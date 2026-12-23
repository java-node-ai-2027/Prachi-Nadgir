
const mongoose = require("mongoose");


// 1. CONNECT TO MONGODB


async function connectDB() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/college");
        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.log("Connection Error:", error.message);
        throw error;
    }
}


// 2. CREATE USER SCHEMA


const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    age: {
        type: Number,
        min: 18
    },

    gender: {
        type: String,
        enum: ["Male", "Female", "Other"]
    },

    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active"
    },

    skills: {
        type: [String],
        default: []
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});


// 3. CREATE MODEL


const User = mongoose.model("User", userSchema);


// 4. CREATE OPERATIONS


// Insert one user
const createUser = async () => {
    try {
        const user = await User.create({
            name: "Prachi",
            email: "prachi@gmail.com",
            age: 23,
            gender: "Female",
            skills: ["JavaScript", "React", "MongoDB"]
        });

        console.log("\nUser Created:", user);

    } catch (error) {
        console.log("Create User Error:", error.message);
    }
};

// Insert multiple users
const createUsers = async () => {
    try {
        const users = await User.insertMany([
            {
                name: "Rahul",
                email: "rahul@gmail.com",
                age: 25,
                gender: "Male",
                status: "Active"
            },
            {
                name: "Sneha",
                email: "sneha@gmail.com",
                age: 22,
                gender: "Female",
                status: "Inactive"
            },
            {
                name: "Amit",
                email: "amit@gmail.com",
                age: 24,
                gender: "Male"
            }
        ]);

        console.log("\nMultiple Users Created:", users);

    } catch (error) {
        console.log("Create Users Error:", error.message);
    }
};


// 5. READ OPERATIONS


// Find all users
const getUsers = async () => {
    try {
        const users = await User.find();
        console.log("\nAll Users:", users);
    } catch (error) {
        console.log(error.message);
    }
};

// Find one user by email
const getUser = async () => {
    try {
        const user = await User.findOne({
            email: "prachi@gmail.com"
        });

        console.log("\nSingle User:", user);
    } catch (error) {
        console.log(error.message);
    }
};

// Find user by ID
const getUserById = async (id) => {
    try {
        const user = await User.findById(id);
        console.log("\nUser By ID:", user);
    } catch (error) {
        console.log(error.message);
    }
};

// Find active users
const getActiveUsers = async () => {
    try {
        const users = await User.find({
            status: "Active"
        });

        console.log("\nActive Users:", users);
    } catch (error) {
        console.log(error.message);
    }
};

// Find users whose age is greater than 22
const getUsersByAge = async () => {
    try {
        const users = await User.find({
            age: { $gt: 22 }
        });

        console.log("\nUsers Above Age 22:", users);
    } catch (error) {
        console.log(error.message);
    }
};


// 6. UPDATE OPERATIONS


// Update one user
const updateUser = async () => {
    try {
        const result = await User.updateOne(
            { email: "prachi@gmail.com" },
            {
                $set: {
                    age: 24
                }
            }
        );

        console.log("\nUpdate Result:", result);
    } catch (error) {
        console.log(error.message);
    }
};

// Find and update one user
const updateUser1 = async () => {
    try {
        const user = await User.findOneAndUpdate(
            { email: "prachi@gmail.com" },
            {
                $set: {
                    status: "Inactive"
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        console.log("\nUpdated User:", user);
    } catch (error) {
        console.log(error.message);
    }
};

// Update multiple users
const updateMultipleUsers = async () => {
    try {
        const result = await User.updateMany(
            { age: { $gt: 23 } },
            {
                $set: {
                    status: "Inactive"
                }
            }
        );

        console.log("\nMultiple Update Result:", result);
    } catch (error) {
        console.log(error.message);
    }
};


// 7. DELETE OPERATIONS


// Delete one user
const deleteUser = async () => {
    try {
        const result = await User.deleteOne({
            email: "prachi@gmail.com"
        });

        console.log("\nDelete Result:", result);
    } catch (error) {
        console.log(error.message);
    }
};

// Delete all inactive users
const deleteInactiveUsers = async () => {
    try {
        const result = await User.deleteMany({
            status: "Inactive"
        });

        console.log("\nInactive Users Deleted:", result);
    } catch (error) {
        console.log(error.message);
    }
};

// Delete user by ID
const deleteUserById = async (id) => {
    try {
        const user = await User.findByIdAndDelete(id);
        console.log("\nDeleted User By ID:", user);
    } catch (error) {
        console.log(error.message);
    }
};

// 8. MAIN FUNCTION


async function main() {
    try {

        // Connect to database
        await connectDB();

        // CREATE
        await createUser();
        await createUsers();

        // READ
        await getUsers();
        await getUser();
        await getActiveUsers();
        await getUsersByAge();

        // UPDATE
        await updateUser();
        await updateUser1();
        await updateMultipleUsers();

        // DELETE
        await deleteUser();
        await deleteInactiveUsers();

    } catch (error) {
        console.log("Application Error:", error.message);

    } finally {
        await mongoose.disconnect();
        console.log("\nMongoDB Disconnected");
    }
}
// 9. EXECUTE APPLICATION

main();
