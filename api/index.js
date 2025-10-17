const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const { default: mongoose } = require("mongoose");
const app = express();
const User = require("./models/User.js");
const bcrypt = require("bcryptjs");
const cookieParser = require("cookie-parser");
const imageDownloader = require("image-downloader");
const multer = require("multer");
const fs = require("fs");
const Place = require("./models/Place.js");
const path = require("path");
const Booking = require("./models/Booking.js");
const BookingModel = require("./models/Booking.js");
const { rejects } = require("assert");
require("dotenv").config();
const bcryptSalt = bcrypt.genSaltSync(10);
const jwtSecret = "fasdfdsfsajdbfjwebffeaedcf";
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.json());
app.use(cookieParser());
// 8E48xpJNBwi6uajL
app.use("/uploads", express.static(__dirname + "/uploads"));
app.use(
  cors({
    credentials: true,
    origin: "http://localhost:5173",
  })
);
// console.log(process.env.MONGO_URL);
mongoose.connect(process.env.MONGO_URL).then(console.log("connected to db"));
function getUserDataFromReq(req) {
  return new Promise((resolve, reject) => {
    jwt.verify(req.cookies.token, jwtSecret, {}, async (err, userData) => {
      if (err) return reject(err); // Corrected!
      resolve(userData);
    });
  });
}

app.get("/test", (req, res) => {
  console.log("listing to server");
  res.json("listning to the request");
});
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userDoc = await User.create({
      name,
      email,
      password: bcrypt.hashSync(password, bcryptSalt),
    });
    res.json(userDoc);
  } catch (e) {
    res.status(422).json(e);
  }
});
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const userDoc = await User.findOne({ email });

  if (userDoc) {
    const passOk = bcrypt.compareSync(password, userDoc.password);

    if (passOk) {
      jwt.sign(
        { email: userDoc.email, id: userDoc._id },
        jwtSecret,
        {},
        (err, token) => {
          if (err) throw err;

          // Ensure the Set-Cookie header is properly sent
          res
            .cookie("token", token, {
              httpOnly: true, // Ensures that the cookie is not accessible via JavaScript
              secure: false, // Ensure this is false during development (HTTP) and true in production (HTTPS)
              sameSite: "Strict", // Controls the cookie's cross-site behavior
              maxAge: 1000 * 60 * 60 * 24, // Cookie expires in 1 day
            })
            .json(userDoc);
        }
      );
    } else {
      res.status(422).json("Incorrect password");
    }
  } else {
    res.status(404).json("User not found");
  }
});

app.get("/profile", (req, res) => {
  const { token } = req.cookies;
  if (token) {
    jwt.verify(token, jwtSecret, {}, async (err, userData) => {
      if (err) throw err;
      const { name, email, _id } = await User.findById(userData.id);
      res.json({ name, email, _id });
    });
  } else {
    res.json(null);
  }
});

app.post("/logout", (req, res) => {
  res.cookie("token", "").json(true);
});

app.post("/upload-by-link", async (req, res) => {
  const { link } = req.body;
  const newName = "photo" + Date.now() + ".jpg";
  await imageDownloader.image({
    url: link,
    dest: __dirname + "/uploads/" + newName,
  });
  res.json(newName);
});

const photosMiddleware = multer({ dest: "uploads" });
app.post("/upload", photosMiddleware.array("photos", 100), (req, res) => {
  const uploadedFiles = [];
  for (let i = 0; i < req.files.length; i++) {
    const { path, originalname } = req.files[i];
    const parts = originalname.split(".");
    const ext = parts[parts.length - 1];
    const newPath = path + "." + ext;
    fs.renameSync(path, newPath);
    uploadedFiles.push(newPath.replace("uploads\\", ""));
  }
  res.json(uploadedFiles);
});

app.post("/places", (req, res) => {
  const { token } = req.cookies;
  const {
    title,
    address,
    photos: addPhotos,
    description,
    perks,
    extraInfo,
    checkIn,
    checkOut,
    maxGuests,
    price,
  } = req.body;
  jwt.verify(token, jwtSecret, {}, async (err, userData) => {
    if (err) throw err;
    const placeDoc = await Place.create({
      owner: userData.id,
      title,
      address,
      photos: addPhotos,
      description,
      perks,
      extraInfo,
      checkIn,
      checkOut,
      maxGuests,
      price,
    });
    res.json(placeDoc);
  });
});

app.get("/all-places", async (req, res) => {
  res.json(await Place.find());
});

app.get("/places", (req, res) => {
  const { token } = req.cookies;
  jwt.verify(token, jwtSecret, {}, async (err, userData) => {
    if (err) throw err;
    const { id } = userData;
    res.json(await Place.find({ owner: id }));
  });
});

app.get("/places/:id", async (req, res) => {
  const { id } = req.params;
  res.json(await Place.findById(id));
});

app.put("/places/:id", async (req, res) => {
  const { token } = req.cookies;
  const {
    title,
    address,
    addPhotos,
    description,
    perks,
    extraInfo,
    checkIn,
    checkOut,
    maxGuests,
    price,
  } = req.body;

  jwt.verify(token, jwtSecret, {}, async (err, userData) => {
    if (err) return res.status(401).json({ error: "Unauthorized" });

    // Validate MongoDB ObjectId
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid Place ID" });
    }

    try {
      const placeDoc = await Place.findById(id);
      if (!placeDoc) return res.status(404).json({ error: "Place not found" });

      if (userData.id !== placeDoc.owner.toString()) {
        return res.status(403).json({ error: "Not authorized" });
      }

      // Update place details
      placeDoc.set({
        title,
        address,
        photos: addPhotos,
        description,
        perks,
        extraInfo,
        checkIn,
        checkOut,
        maxGuests,
        price,
      });

      await placeDoc.save();
      res.json({ message: "Place updated successfully" });
    } catch (error) {
      console.error("Error updating place:", error);
      res
        .status(500)
        .json({ error: "Internal Server Error", details: error.message });
    }
  });
});

// app.post("/bookings", async (req, res) => {
//   const userData = await getUserDataFromReq(req);
//   const { place, checkIn, checkOut, numberOfGuests, userName, mobile, price } =
//     req.body;
//   BookingModel.create({
//     place,
//     checkIn,
//     checkOut,
//     numberOfGuests,
//     userName,
//     mobile,
//     price,
//     user: userData.id,
//   })
//     .then((doc) => {
//       res.json(doc);
//     })
//     .catch((err) => {
//       throw err;
//     });
// });

// app.get("/bookings", async (req, res) => {
//   const userData = await getUserDataFromReq(req);
//   res.json(await Booking.find({ user: userData.id }));
// });

app.post("/bookings", async (req, res) => {
  try {
    const userData = await getUserDataFromReq(req);
    console.log("User Data:", userData); // Debugging

    const {
      place,
      checkIn,
      checkOut,
      numberOfGuests,
      userName,
      mobile,
      price,
    } = req.body;
    console.log("Received Booking Data:", req.body); // Debugging

    const newBooking = await BookingModel.create({
      place,
      checkIn,
      checkOut,
      numberOfGuests,
      userName,
      mobile,
      price,
      user: userData.id,
    });

    res.json(newBooking);
  } catch (err) {
    console.error("Error creating booking:", err);
    res.status(500).json({ error: "Booking creation failed" });
  }
});
app.get("/bookings", async (req, res) => {
  try {
    const userData = await getUserDataFromReq(req);
    // console.log("Fetching bookings for user:", userData.id); // Debugging

    const bookings = await BookingModel.find({ user: userData.id }).populate(
      "place"
    );
    res.json(bookings);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});
app.listen(4000);
