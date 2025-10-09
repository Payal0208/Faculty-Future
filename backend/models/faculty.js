const facultySchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    coverLetter: String,
    position: String,
    department: String,
    expertise: String,
    joinDate: Date,
    retDate: Date,
    retired: { type: Boolean, default: false },
});

const openingSchema = new mongoose.Schema({
    position: String,
    department: String,
    expertise: String,
    deadline: Date,
    retired: { type: Boolean, default: false },
});

const Faculty = mongoose.model("Faculty", facultySchema);
const Opening = mongoose.model("Opening", openingSchema);
