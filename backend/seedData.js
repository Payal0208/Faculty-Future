// backend/seedData.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const seedData = async () => {
    try {
        // Connect to MongoDB Atlas
        await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://payal:payal@cluster0.nabvn.mongodb.net/faculty_PBL_Project?retryWrites=true&w=majority&appName=Cluster0', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log('Connected to MongoDB Atlas');

        // Clear existing data
        await User.deleteMany({});
        console.log('Cleared existing data');

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('payal123', salt);

        // Create sample user
        const user = new User({
            name: 'Payal Pachorkar',
            email: 'payal@gmail.com',
            password: hashedPassword,
            faculty: [
                {
                    name: 'Sakshi Malpure',
                    email: 'sakshi.malpure@university.edu',
                    phone: '123-456-7890',
                    coverLetter: 'Experienced professor with 10+ years in Computer Science',
                    position: 'Professor',
                    department: 'Computer Science',
                    expertise: 'Artificial Intelligence',
                    joinDate: new Date('2015-08-15'),
                    retDate: new Date('2035-08-14'),
                    retired: false
                },
                {
                    name: 'Rohan Tyagi',
                    email: 'rohan.tyagi@university.edu',
                    phone: '123-456-7891',
                    coverLetter: 'Specialized in Data Structures and Algorithms',
                    position: 'Associate Professor',
                    department: 'Computer Science',
                    expertise: 'Data Structures',
                    joinDate: new Date('2018-01-15'),
                    retDate: new Date('2038-01-14'),
                    retired: false
                },
                {
                    name: 'Priti Shah',
                    email: 'priti.shah@university.edu',
                    phone: '123-456-7892',
                    coverLetter: 'Expert in Electrical Circuits and Power Systems',
                    position: 'Professor',
                    department: 'Electrical Engineering',
                    expertise: 'Power Systems',
                    joinDate: new Date('2012-03-10'),
                    retDate: new Date('2032-03-09'),
                    retired: false
                },
                {
                    name: 'Sarah Khan',
                    email: 'sarah.khan@university.edu',
                    phone: '123-456-7893',
                    coverLetter: 'Specialized in Thermodynamics and Fluid Mechanics',
                    position: 'Associate Professor',
                    department: 'Mechanical Engineering',
                    expertise: 'Thermodynamics',
                    joinDate: new Date('2016-07-20'),
                    retDate: new Date('2036-07-19'),
                    retired: false
                },
                {
                    name: 'Sayali Deshmukh',
                    email: 'sayali.deshmukh@university.edu',
                    phone: '123-456-7894',
                    coverLetter: 'Expert in Structural Engineering and Concrete Technology',
                    position: 'Professor',
                    department: 'Civil Engineering',
                    expertise: 'Structural Engineering',
                    joinDate: new Date('2010-11-05'),
                    retDate: new Date('2030-11-04'),
                    retired: false
                }
            ],
            apply: [
                {
                    position: 'Assistant Professor',
                    department: 'Computer Science',
                    expertise: 'Machine Learning',
                    deadline: new Date('2023-12-31'),
                    retired: false
                },
                {
                    position: 'Lecturer',
                    department: 'Electrical Engineering',
                    expertise: 'Power Systems',
                    deadline: new Date('2023-11-30'),
                    retired: false
                },
                {
                    position: 'Professor',
                    department: 'Mechanical Engineering',
                    expertise: 'Thermodynamics',
                    deadline: new Date('2024-01-15'),
                    retired: false
                },
                {
                    position: 'Associate Professor',
                    department: 'Civil Engineering',
                    expertise: 'Structural Engineering',
                    deadline: new Date('2024-02-28'),
                    retired: false
                },
                {
                    position: 'Assistant Professor',
                    department: 'Electronics Engineering',
                    expertise: 'VLSI Design',
                    deadline: new Date('2024-03-15'),
                    retired: false
                },
                {
                    position: 'Professor',
                    department: 'Computer Science',
                    expertise: 'Cybersecurity',
                    deadline: new Date('2024-04-10'),
                    retired: false
                },
                {
                    position: 'Lecturer',
                    department: 'Mechanical Engineering',
                    expertise: 'Robotics',
                    deadline: new Date('2024-05-20'),
                    retired: false
                },
                {
                    position: 'Associate Professor',
                    department: 'Electrical Engineering',
                    expertise: 'Renewable Energy',
                    deadline: new Date('2024-06-30'),
                    retired: false
                },
                {
                    position: 'Assistant Professor',
                    department: 'Civil Engineering',
                    expertise: 'Geotechnical Engineering',
                    deadline: new Date('2024-07-15'),
                    retired: false
                },
                {
                    position: 'Professor',
                    department: 'Electronics Engineering',
                    expertise: 'Embedded Systems',
                    deadline: new Date('2024-08-25'),
                    retired: false
                }
            ]
        });

        await user.save();
        console.log('Sample data seeded successfully with 5 faculty and 10 vacancies');

        mongoose.connection.close();
        console.log('Database connection closed');
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();