# CampusOS Master Data
# Session: 2026-27
# Semester: III
# Batch: B1
# Department: Computer Science (CS)


college = {
    "name": "Raja Balwant Singh Engineering Technical Campus, Bichpuri (Agra)",
    "department": "Computer Science (CS)",
    "semester": 3,
    "session": "2026-27",
    "batch": "B1",
    "timetable_room": "235",
    "regular_class_room": "235",
    "special_room": "226",
    "lunch_break": "12:15 PM - 1:15 PM",
    "working_days": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ]
}


student = {
    "name": "CampusOS Student",
    "semester": 3,
    "department": "Computer Science (CS)",
    "batch": "B1",
    "session": "2026-27",
    "status": "active"
}


teachers = [
    {
        "code": "ASJ",
        "name": "Mr. Alok Singh Jadaun"
    },
    {
        "code": "Aman",
        "name": "Dr. Aman Singh"
    },
    {
        "code": "R.Sh",
        "name": "Dr. Rohit Sharma"
    },
    {
        "code": "GS",
        "name": "Mr. Gaurav Singh"
    }
]


subjects = [
    {
        "code": "BCS 301",
        "name": "Data Structures",
        "short_name": "DS",
        "group": "Data Structures",
        "teacher": "Mr. Alok Singh Jadaun",
        "teacher_code": "ASJ",
        "batch": "B1",
        "class_type": "Theory"
    },
    {
        "code": "BCS 302",
        "name": "Computer Architecture & Organization",
        "short_name": "CAO",
        "group": "Computer Architecture (CAO)",
        "teacher": "Dr. Aman Singh",
        "teacher_code": "Aman",
        "batch": "B1",
        "class_type": "Theory"
    },
    {
        "code": "BCS 303",
        "name": "Discrete Structures & Theory of Logic",
        "short_name": "DSTL",
        "group": "Discrete Structures (DSTL)",
        "teacher": "Dr. Rohit Sharma",
        "teacher_code": "R.Sh",
        "batch": "B1",
        "class_type": "Theory"
    },
    {
        "code": "BCS 351",
        "name": "Data Structures Lab",
        "short_name": "DS LAB",
        "group": "Labs",
        "teacher": "Mr. Alok Singh Jadaun",
        "teacher_code": "ASJ",
        "batch": "B1",
        "class_type": "Lab"
    },
    {
        "code": "BCS 352",
        "name": "Computer Architecture Lab",
        "short_name": "CAO LAB",
        "group": "Labs",
        "teacher": "Dr. Aman Singh",
        "teacher_code": "Aman",
        "batch": "B1",
        "class_type": "Lab"
    },
    {
        "code": "BCS 353",
        "name": "Web Designing Workshop",
        "short_name": "WDW LAB",
        "group": "Labs",
        "teacher": "Dr. Rohit Sharma",
        "teacher_code": "R.Sh",
        "batch": "B1",
        "class_type": "Lab"
    },
    {
        "code": "BCC 302",
        "name": "Programming Principles",
        "short_name": "GL1CS",
        "group": "Programming (BCC)",
        "teacher": "Dr. Aman Singh",
        "teacher_code": "Aman",
        "batch": "B1",
        "class_type": "Theory"
    },
    {
        "code": "BOE 310",
        "name": "Basic Civil & Mechanical Engineering",
        "short_name": "DE GL3EC",
        "group": "Engineering Electives (BOE)",
        "teacher": "Mr. Alok Singh Jadaun",
        "teacher_code": "ASJ",
        "batch": "B1",
        "class_type": "Theory"
    },
    {
        "code": "BOE 309",
        "name": "Basic Electrical Engineering",
        "short_name": "EE GL2EE",
        "group": "Engineering Electives (BOE)",
        "teacher": None,
        "teacher_code": None,
        "batch": "B1",
        "class_type": "Theory"
    },
    {
        "code": "BVE 301",
        "name": "Universal Human Values & Professional Ethics",
        "short_name": "UHVPE GL1HU",
        "group": "Human Values (BVE)",
        "teacher": "Dr. Rohit Sharma",
        "teacher_code": "R.Sh",
        "batch": "B1",
        "class_type": "Theory"
    },
    {
        "code": "PDP",
        "name": "Professional Development Program",
        "short_name": "GL1PC",
        "group": "PDP / Activities",
        "teacher": "Assigned Faculty",
        "teacher_code": None,
        "batch": "B1",
        "class_type": "Professional Development"
    },
    {
        "code": "LIBRARY OP",
        "name": "Library / Self Study",
        "short_name": "Self Study",
        "group": "Library / Self Study",
        "teacher": None,
        "teacher_code": None,
        "batch": "B1",
        "class_type": "Self Study"
    },
    {
        "code": "REVISION CLASS",
        "name": "Revision Class",
        "short_name": "Revision",
        "group": "Revision / Library",
        "teacher": "Dr. Rohit Sharma",
        "teacher_code": "R.Sh",
        "batch": "B1",
        "class_type": "Revision"
    },
    {
        "code": "STUDENT ACTIVITIES",
        "name": "Student Activities",
        "short_name": "Activities",
        "group": "PDP / Activities",
        "teacher": "Mr. Gaurav Singh",
        "teacher_code": "GS",
        "batch": "B1",
        "class_type": "Student Activities"
    }
]


timetable = {

    "Monday": [
        {
            "time": "10:00 AM - 10:45 AM",
            "code": "BCS 303",
            "subject": "Discrete Structures & Theory of Logic",
            "teacher": "Dr. Rohit Sharma",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "10:45 AM - 11:30 AM",
            "code": "BCS 353 / BCS 301T / BCS 302T",
            "subject": "Batch-wise Classes",
            "teacher": "Dr. Rohit Sharma / Mr. Alok Singh Jadaun / Dr. Aman Singh",
            "type": "Lab / Tutorial",
            "room": "235"
        },
        {
            "time": "11:30 AM - 12:15 PM",
            "code": "BCS 301",
            "subject": "Data Structures",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Tutorial",
            "room": "226"
        },
        {
            "time": "1:15 PM - 2:00 PM",
            "code": "BCS 302",
            "subject": "Computer Architecture & Organization",
            "teacher": "Dr. Aman Singh",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "2:00 PM - 2:45 PM",
            "code": "BVE 301",
            "subject": "Universal Human Values & Professional Ethics",
            "teacher": "Dr. Rohit Sharma",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "2:45 PM - 3:30 PM",
            "code": "LIBRARY OP",
            "subject": "Library / Self Study",
            "teacher": None,
            "type": "Self Study",
            "room": "235"
        },
        {
            "time": "3:30 PM - 4:15 PM",
            "code": "BCS 301",
            "subject": "Data Structures",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Theory",
            "room": "235"
        }
    ],

    "Tuesday": [
        {
            "time": "10:00 AM - 10:45 AM",
            "code": "BOE 310",
            "subject": "Basic Civil & Mechanical Engineering",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "10:45 AM - 11:30 AM",
            "code": "BCS 301",
            "subject": "Data Structures",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "11:30 AM - 12:15 PM",
            "code": "STUDENT ACTIVITIES",
            "subject": "Student Activities",
            "teacher": "Mr. Gaurav Singh",
            "type": "Student Activities",
            "room": "235"
        },
        {
            "time": "1:15 PM - 2:00 PM",
            "code": "BCS 351",
            "subject": "Data Structures Lab",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Lab",
            "room": "235"
        },
        {
            "time": "2:00 PM - 2:45 PM",
            "code": "BCS 352",
            "subject": "Computer Architecture Lab",
            "teacher": "Dr. Aman Singh",
            "type": "Lab",
            "room": "235"
        },
        {
            "time": "2:45 PM - 3:30 PM",
            "code": "BCC 302",
            "subject": "Programming Principles",
            "teacher": "Dr. Aman Singh",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "3:30 PM - 4:15 PM",
            "code": "BCS 302",
            "subject": "Computer Architecture & Organization",
            "teacher": "Dr. Aman Singh",
            "type": "Theory",
            "room": "235"
        }
    ],

    "Wednesday": [
        {
            "time": "10:00 AM - 10:45 AM",
            "code": "BCS 302",
            "subject": "Computer Architecture & Organization",
            "teacher": "Dr. Aman Singh",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "10:45 AM - 11:30 AM",
            "code": "BOE 310",
            "subject": "Basic Civil & Mechanical Engineering",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "11:30 AM - 12:15 PM",
            "code": "PDP",
            "subject": "Professional Development Program",
            "teacher": "Assigned Faculty",
            "type": "PDP",
            "room": "235"
        },
        {
            "time": "1:15 PM - 2:00 PM",
            "code": "BCC 302",
            "subject": "Programming Principles",
            "teacher": "Dr. Aman Singh",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "2:00 PM - 2:45 PM",
            "code": "BCS 353",
            "subject": "Web Designing Workshop",
            "teacher": "Dr. Rohit Sharma",
            "type": "Lab",
            "room": "235"
        },
        {
            "time": "2:45 PM - 3:30 PM",
            "code": "BCS 353",
            "subject": "Web Designing Workshop",
            "teacher": "Dr. Rohit Sharma",
            "type": "Lab",
            "room": "235"
        },
        {
            "time": "3:30 PM - 4:15 PM",
            "code": "REVISION CLASS",
            "subject": "Revision Class",
            "teacher": "Dr. Rohit Sharma",
            "type": "Revision",
            "room": "235"
        }
    ],

    "Thursday": [
        {
            "time": "10:00 AM - 10:45 AM",
            "code": "BCS 302",
            "subject": "Computer Architecture & Organization",
            "teacher": "Dr. Aman Singh",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "10:45 AM - 11:30 AM",
            "code": "BCS 303",
            "subject": "Discrete Structures & Theory of Logic",
            "teacher": "Dr. Rohit Sharma",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "11:30 AM - 12:15 PM",
            "code": "REVISION CLASS",
            "subject": "Revision Class",
            "teacher": "Dr. Rohit Sharma",
            "type": "Revision",
            "room": "235"
        },
        {
            "time": "1:15 PM - 2:00 PM",
            "code": "STUDENT ACTIVITIES",
            "subject": "Student Activities",
            "teacher": "Mr. Gaurav Singh",
            "type": "Student Activities",
            "room": "235"
        },
        {
            "time": "2:00 PM - 2:45 PM",
            "code": "BOE 310",
            "subject": "Basic Civil & Mechanical Engineering",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "2:45 PM - 3:30 PM",
            "code": "BVE 301",
            "subject": "Universal Human Values & Professional Ethics",
            "teacher": "Dr. Rohit Sharma",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "3:30 PM - 4:15 PM",
            "code": "BCS 301",
            "subject": "Data Structures",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Theory",
            "room": "235"
        }
    ],

    "Friday": [
        {
            "time": "10:00 AM - 10:45 AM",
            "code": "BCS 303",
            "subject": "Discrete Structures & Theory of Logic",
            "teacher": "Dr. Rohit Sharma",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "10:45 AM - 11:30 AM",
            "code": "BCS 351",
            "subject": "Data Structures Lab",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Lab",
            "room": "235"
        },
        {
            "time": "11:30 AM - 12:15 PM",
            "code": "BCS 301",
            "subject": "Data Structures",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "1:15 PM - 2:00 PM",
            "code": "BCS 301",
            "subject": "Data Structures",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "2:00 PM - 2:45 PM",
            "code": "BVE 301",
            "subject": "Universal Human Values & Professional Ethics",
            "teacher": "Dr. Rohit Sharma",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "2:45 PM - 3:30 PM",
            "code": "BOE 309",
            "subject": "Basic Electrical Engineering",
            "teacher": None,
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "3:30 PM - 4:15 PM",
            "code": "LIBRARY OP",
            "subject": "Library / Self Study",
            "teacher": None,
            "type": "Self Study",
            "room": "235"
        }
    ],

    "Saturday": [
        {
            "time": "10:00 AM - 10:45 AM",
            "code": "BCS 302",
            "subject": "Computer Architecture & Organization",
            "teacher": "Dr. Aman Singh",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "10:45 AM - 11:30 AM",
            "code": "BOE 310",
            "subject": "Basic Civil & Mechanical Engineering",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "11:30 AM - 12:15 PM",
            "code": "STUDENT ACTIVITIES",
            "subject": "Student Activities",
            "teacher": "Mr. Gaurav Singh",
            "type": "Student Activities",
            "room": "235"
        },
        {
            "time": "1:15 PM - 2:00 PM",
            "code": "BCS 301",
            "subject": "Data Structures",
            "teacher": "Mr. Alok Singh Jadaun",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "2:00 PM - 2:45 PM",
            "code": "BCS 303",
            "subject": "Discrete Structures & Theory of Logic",
            "teacher": "Dr. Rohit Sharma",
            "type": "Theory",
            "room": "235"
        },
        {
            "time": "2:45 PM - 3:30 PM",
            "code": "BCS 353",
            "subject": "Web Designing Workshop",
            "teacher": "Dr. Rohit Sharma",
            "type": "Lab",
            "room": "235"
        },
        {
            "time": "3:30 PM - 4:15 PM",
            "code": "BCS 353",
            "subject": "Web Designing Workshop",
            "teacher": "Dr. Rohit Sharma",
            "type": "Lab",
            "room": "235"
        }
    ]
}


tutorials = [
    {
        "code": "BCS 301",
        "subject": "Data Structures",
        "type": "DS Tutorial",
        "day": "Monday",
        "time": "11:30 AM - 12:15 PM"
    },
    {
        "code": "BCS 302",
        "subject": "Computer Architecture & Organization",
        "type": "CAO Tutorial",
        "day": "Monday",
        "time": "10:45 AM - 11:30 AM"
    },
    {
        "code": "BOE 310",
        "subject": "Basic Civil & Mechanical Engineering",
        "type": "DE Tutorial",
        "day": "Friday",
        "time": "11:30 AM - 12:15 PM"
    },
    {
        "code": "BCS 303",
        "subject": "Discrete Structures & Theory of Logic",
        "type": "DSTL Tutorial",
        "day": "Friday",
        "time": "11:30 AM - 12:15 PM"
    }
]


labs = [
    {
        "code": "BCS 351",
        "subject": "Data Structures Lab",
        "type": "DS LAB",
        "day": "Tuesday",
        "time": "1:15 PM - 2:00 PM"
    },
    {
        "code": "BCS 351",
        "subject": "Data Structures Lab",
        "type": "DS LAB",
        "day": "Friday",
        "time": "10:45 AM - 11:30 AM"
    },
    {
        "code": "BCS 352",
        "subject": "Computer Architecture Lab",
        "type": "CAO LAB",
        "day": "Tuesday",
        "time": "2:00 PM - 2:45 PM"
    },
    {
        "code": "BCS 352",
        "subject": "Computer Architecture Lab",
        "type": "CAO LAB",
        "day": "Friday",
        "time": "11:30 AM - 12:15 PM"
    },
    {
        "code": "BCS 353",
        "subject": "Web Designing Workshop",
        "type": "WDW LAB",
        "day": "Wednesday",
        "time": "2:00 PM - 2:45 PM"
    },
    {
        "code": "BCS 353",
        "subject": "Web Designing Workshop",
        "type": "WDW LAB",
        "day": "Wednesday",
        "time": "2:45 PM - 3:30 PM"
    },
    {
        "code": "BCS 353",
        "subject": "Web Designing Workshop",
        "type": "WDW LAB",
        "day": "Saturday",
        "time": "2:45 PM - 3:30 PM"
    },
    {
        "code": "BCS 353",
        "subject": "Web Designing Workshop",
        "type": "WDW LAB",
        "day": "Saturday",
        "time": "3:30 PM - 4:15 PM"
    }
]
attendance = [
    {
        "subject": "Data Structures",
        "code": "BCS 301",
        "percentage": 86,
        "present": 18,
        "total": 21
    },
    {
        "subject": "Computer Architecture",
        "code": "BCS 302",
        "percentage": 78,
        "present": 14,
        "total": 18
    },
    {
        "subject": "Discrete Structures",
        "code": "BCS 303",
        "percentage": 91,
        "present": 20,
        "total": 22
    },
    {
        "subject": "Basic Civil & Mechanical Engineering",
        "code": "BOE 310",
        "percentage": 81,
        "present": 16,
        "total": 20
    }
]
assignments = [
    {"id": 1, "subject": "Data Structures", "title": "Binary Trees & Graphs", "due": "5 September", "category": "due", "priority": "high", "completed": False},
    {"id": 2, "subject": "Computer Architecture", "title": "CPU Pipeline Report", "due": "8 September", "category": "upcoming", "priority": "medium", "completed": False},
    {"id": 3, "subject": "Discrete Structures", "title": "Logic Problem Set", "due": "12 September", "category": "upcoming", "priority": "low", "completed": False},
    {"id": 4, "subject": "Data Structures", "title": "Sorting Algorithms", "due": "30 August", "category": "completed", "priority": "medium", "completed": True},
    {"id": 5, "subject": "Computer Architecture", "title": "Memory Hierarchy Notes", "due": "28 August", "category": "completed", "priority": "low", "completed": True},
]

notices = [
    {"id": 1, "title": "Mid-semester examination schedule released", "date": "4 September", "category": "Important", "description": "The academic office has published the mid-semester examination schedule for all departments.", "author": "Academic Office"},
    {"id": 2, "title": "Annual Tech Fest registrations are now open", "date": "3 September", "category": "Event", "description": "Register for hackathons, workshops, competitions and technology showcases.", "author": "Student Council"},
    {"id": 3, "title": "Computer lab maintenance scheduled", "date": "2 September", "category": "General", "description": "Computer Lab B will remain unavailable from 4 PM to 6 PM on Friday.", "author": "IT Services"},
    {"id": 4, "title": "Internal assessment submission deadline", "date": "1 September", "category": "Academic", "description": "All internal assessment records must be submitted before the upcoming deadline.", "author": "Department Office"},
]

events = [
    {"title": "Campus Tech Fest 2026", "date": "18", "month": "SEP", "category": "Hackathon", "time": "10:00 AM", "location": "Main Auditorium", "description": "Three days of hackathons, workshops, technology showcases and student innovation."},
    {"title": "AI & Future Technologies Workshop", "date": "12", "month": "SEP", "category": "Workshop", "time": "2:00 PM", "location": "Seminar Hall", "description": "An interactive workshop exploring AI, automation and emerging technologies."},
    {"title": "Inter College Sports Meet", "date": "20", "month": "SEP", "category": "Sports", "time": "8:00 AM", "location": "Sports Ground", "description": "Inter-college sports trials and competitions."},
]