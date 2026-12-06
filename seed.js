require("dotenv").config();

const mongoose = require("mongoose");
const Note = require("./models/Note");

const seedNotes = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        await Note.deleteMany({});

        const notes = [
            {
                title: "Learning JavaScript",
                content: "Understanding variables and functions",
                category: "General"
            },
            {
                title: "Complete Assignment",
                content: "Finish MongoDB assignment",
                category: "Work"
            },
            {
                title: "Personal Goals",
                content: "Improve daily learning habits",
                category: "Personal"
            },
            {
                title: "Project Ideas",
                content: "Build a Notes application",
                category: "Ideas"
            },
            {
                title: "Learning React",
                content: "Practice React hooks and components",
                category: "Work"
            }
        ];

        await Note.insertMany(notes);

        const allNotes = await Note.find();
        console.log("Total notes in database:", allNotes.length);
        console.log(allNotes);

        console.log("5 Notes Added Successfully");

    } catch (error) {
        console.log("Seeding Error:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

seedNotes();