# 🚍 GMIT Bus Live Tracking System

A real-time **bus tracking web application** built using **Node.js, Express.js, Leaflet.js, and browser GPS**.

This project allows:

- 🚌 Live bus location tracking
- 📍 Student live location tracking
- 🌍 Satellite and normal map view
- 📡 Real-time GPS updates
- 🛣 Bus route display
- 📱 Mobile GPS sender page
- 🧭 Auto bus direction rotation
- ⚡ Real-time updates every 2 seconds

---

## 📌 Project Overview

The GMIT Bus Tracking System helps students track college buses live on an interactive map.

### Two Main Modules

### 1) Tracking Dashboard (`index.html`)
Used by students to view:

- all active buses
- live student location
- bus routes
- zoom controls
- map movement controls
- satellite / normal map toggle

---

### 2) Mobile GPS Sender (`mobile.html`)
Used by the bus driver (or any mobile device inside the bus) to send live GPS coordinates to the server.

This page continuously sends:

- latitude
- longitude
- bus number
- route name

to the backend server.

---

## 🛠 Technologies Used

- **Node.js**
- **Express.js**
- **Leaflet.js**
- **OpenStreetMap**
- **Esri Satellite Tiles**
- **HTML**
- **CSS**
- **JavaScript**
- **Browser Geolocation API**
- **Ngrok** (for public mobile access)

---

## 📂 Project Folder Structure

```bash
bus-tracking-system/
│
├── node_modules/
│
├── public/
│   ├── app.js
│   ├── index.html
│   ├── mobile.html
│   └── style.css
│
├── routes/
│
├── README.md
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

---

## ✨ Features

### 🚌 Live Bus Tracking
Shows all buses on the map in real-time.

---

### 📍 Student Location Tracking
Tracks student location using browser GPS.

---

### 🌍 Map Modes
Supports:

- Satellite view
- Normal map view

---

### 🧭 Bus Direction Rotation
Bus icon rotates according to movement direction.

---

### 🛣 Route Display
Displays:

```text
Bus Number (Route Name)
```

Example:

```text
Bus 12 (GMIT → KSRTC Bus Stand)
```

---

### ⚡ Auto Refresh
Bus locations refresh every **2 seconds**.

---

## 🚀 How the System Works

### Step 1
Driver opens:

```text
mobile.html
```

---

### Step 2
Driver enters:

- bus number
- route

Then clicks:

```text
Start Tracking
```

---

### Step 3
Mobile GPS sends live location to:

```text
/update-location
```

---

### Step 4
Student opens:

```text
index.html
```

---

### Step 5
Map fetches data from:

```text
/locations
```

and displays live buses.

---

# ⚙️ Installation Guide (Step-by-Step for Beginners)

Follow these steps carefully.

---

## Step 1: Open Terminal

On Mac:

Press:

```text
Command + Space
```

Search:

```text
Terminal
```

Open it.

---

## Step 2: Go to Project Folder

Use `cd` command.

Example:

```bash
cd "/Users/pavanbr/Desktop/BusTrackingSystem"
```

Replace with your actual folder path.

To verify:

```bash
pwd
```

---

## Step 3: Install Node Modules

Run:

```bash
npm install
```

This installs all required packages.

---

## Step 4: Check Installed Files

Run:

```bash
ls
```

You should see:

```text
node_modules
package.json
server.js
public
```

---

## ▶️ How to Run the Project

---

## Step 1: Start Server

Run:

```bash
node server.js
```

You should see:

```text
🚍 Server running at http://localhost:3000
```

---

## Step 2: Open Student Dashboard

Open browser and go to:

```text
http://localhost:3000
```

This opens:

```text
index.html
```

---

## Step 3: Open Mobile GPS Sender

Open in another device/browser:

```text
http://localhost:3000/mobile.html
```

---

## 📱 Run Mobile Tracking Using Phone

If using phone, use **ngrok**.

Run:

```bash
ngrok http 3000
```

Copy generated public URL.

Example:

```text
https://abc123.ngrok-free.app
```

Open this on mobile:

```text
https://abc123.ngrok-free.app/mobile.html
```

---

## 🧪 Testing the Project

### Open laptop
```text
localhost:3000
```

---

### Open phone
```text
ngrok-url/mobile.html
```

---

### Start tracking
Enter:

```text
Bus Number: 12
Route: GMIT → KSRTC Bus Stand
```

Click:

```text
Start Tracking
```

---

### Result
Live bus appears on student dashboard.

---

## 🔥 API Endpoints

---

### Update Bus Location

```text
POST /update-location
```

---

### Get Active Buses

```text
GET /locations
```

---

### Remove Bus

```text
POST /remove-bus
```

---

## 📸 Expected Output

- live bus markers
- route labels
- student GPS marker
- moving map updates
- satellite map

---

## 👨‍💻 Author

**Pavan BR**

GMIT Bus Live Tracking System Project

---

## 📄 License

For academic and project use.

## 🗂️  HOW TO RUN IN VS CODE

STEP 1. 

pavanbr@Pavans-MacBook-Air bus tracking protitype % ls                ## this cmd ls  list out the files 
trackings       
pavanbr@Pavans-MacBook-Air bus tracking protitype % cd trackings  ## go into the file bus_tracking by this command
pavanbr@Pavans-MacBook-Air bus_tracking % npm start                   ## this npm cmd starts to run it in localserver

> bus-tracking-protitype@1.0.0 start
> node server.js

Server running at http://localhost:3000 

#run this in first terminal 
it shows :
node server.js
Server running at http://localhost:3000

STEP 2 
ngrok http 3000                                                        ## run this ngrok http 3000 cmd in the second terminal

it shows :
ngrok                                                 (Ctrl+C to quit)
                                                                                               
LLMs 4x smaller, 2x faster: https://ngrok.com/blog/quantization                                
                                                                                               
Session Status                online                                                           
Account                       pavanbr041207@gmail.com (Plan: Free)                             
Version                       3.37.3                                                           
Region                        India (in)                                                       
Web Interface                 http://127.0.0.1:4040                                            
Forwarding                    https://pseudoviperous-krysta-dampishly.ngrok-free.dev -> http://

STEP 3. 
https://pseudoviperous-krysta-dampishly.ngrok-free.dev/mobile.html  
##run this in the moble of driver allow the location access

STEP 4.
http://localhost:3000   (this is for the local system which cannot be accesed in the internet)

or 

 https://pseudoviperous-krysta-dampishly.ngrok-free.dev/index.html (this is the ngrok link that can be accesed in the internet)

 
---

# ✅ Why this README is important

It helps you:
- Show project in interviews 🎯
- Upload to GitHub 💼
- Understand full system flow
- Rebuild project later easily

---

# 🚀 If you want next upgrade (optional)

I can help you next with:

- 🔥 Multiple bus tracking system  
- 🔥 Save route history in database (MongoDB)  
- 🔥 Show speed + distance traveled  
- 🔥 Real-time dashboard UI upgrade  
- 🔥 Mobile app version (no browser limit)

Just tell 👍