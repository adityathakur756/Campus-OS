from flask import Flask, jsonify, request
from flask_cors import CORS

from data import (
    college,
    student,
    teachers,
    subjects,
    timetable,
    tutorials,
    labs,
    attendance,
    assignments,
      notices,
events
)


app = Flask(__name__)
CORS(app)


# =========================
# HEALTH CHECK
# =========================

@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "success",
        "message": "CampusOS backend is running"
    })


# =========================
# COLLEGE INFORMATION
# =========================

@app.route("/api/college", methods=["GET"])
def get_college():
    return jsonify(college)


# =========================
# STUDENT INFORMATION
# =========================

@app.route("/api/student", methods=["GET"])
def get_student():
    return jsonify(student)


# =========================
# SUBJECTS
# =========================

@app.route("/api/subjects", methods=["GET"])
def get_subjects():
    return jsonify(subjects)


# =========================
# TEACHERS
# =========================

@app.route("/api/teachers", methods=["GET"])
def get_teachers():
    return jsonify(teachers)


# =========================
# TIMETABLE
# =========================

@app.route("/api/timetable", methods=["GET"])
def get_timetable():
    return jsonify(timetable)


# =========================
# TUTORIALS
# =========================

@app.route("/api/tutorials", methods=["GET"])
def get_tutorials():
    return jsonify(tutorials)


# =========================
# LABS
# =========================

@app.route("/api/labs", methods=["GET"])
def get_labs():
    return jsonify(labs)


# =========================
# ATTENDANCE
# =========================
@app.route("/api/attendance", methods=["GET"])
def get_attendance():
    return jsonify(attendance)

# =========================
# ASSIGNMENTS
# =========================
@app.route("/api/assignments", methods=["GET"])
def get_assignments():
    return jsonify(assignments)

# YAHAN PUT wala update_assignment code paste hoga


@app.route("/api/assignments/<int:assignment_id>", methods=["PUT"])
def update_assignment(assignment_id):
    data = request.get_json()

    assignment = next(
        (item for item in assignments if item["id"] == assignment_id),
        None
    )

    if not assignment:
        return jsonify({
            "status": "error",
            "message": "Assignment not found"
        }), 404

    allowed_fields = [
        "subject",
        "title",
        "due",
        "category",
        "priority",
        "completed"
    ]

    for field in allowed_fields:
        if field in data:
            assignment[field] = data[field]

    return jsonify({
        "status": "success",
        "message": "Assignment updated successfully",
        "assignment": assignment
    })
#YHA SE POST CODE H
@app.route("/api/assignments", methods=["POST"])
def create_assignment():
    data = request.get_json()

    if not data:
        return jsonify({
            "status": "error",
            "message": "Assignment data is required"
        }), 400

    required_fields = ["subject", "title", "due", "priority"]

    for field in required_fields:
        if not data.get(field):
            return jsonify({
                "status": "error",
                "message": f"{field} is required"
            }), 400

    new_id = max(
        [assignment["id"] for assignment in assignments],
        default=0
    ) + 1

    new_assignment = {
        "id": new_id,
        "subject": data["subject"],
        "title": data["title"],
        "due": data["due"],
        "category": data.get("category", "upcoming"),
        "priority": data["priority"],
        "completed": False
    }

    assignments.append(new_assignment)

    return jsonify({
        "status": "success",
        "message": "Assignment created successfully",
        "assignment": new_assignment
    }), 201

# =========================
# NOTICES
# =========================
@app.route("/api/notices", methods=["GET"])
def get_notices():
    return jsonify(notices)

# =========================
# EVENTS
# =========================
@app.route("/api/events", methods=["GET"])
def get_events():
    return jsonify(events)

# SERVER START
# =========================

if __name__ == "__main__":
    app.run(debug=True)