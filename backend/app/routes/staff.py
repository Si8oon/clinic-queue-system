from flask import Blueprint, jsonify
from app import db
from app.models import Appointment
from app.services import send_sms

staff_bp = Blueprint('staff', __name__)

@staff_bp.route('/queue/<int:slot_id>', methods=['GET'])
def get_queue(slot_id):
    appointments = Appointment.query.filter_by(slot_id=slot_id).order_by(Appointment.created_at).all()
    queue_data = []
    for appt in appointments:
        queue_data.append({
            "appointment_id": appt.id,
            "user_name": appt.student.name,
            "index_number": appt.student.index_number,
            "status": appt.status,
            "reason": appt.reason,
            "symptom_notes": appt.symptom_notes,
            "booked_at": appt.created_at.strftime("%H:%M")
        })
    return jsonify(queue_data), 200

@staff_bp.route('/call-next/<int:slot_id>', methods=['POST'])
def call_next(slot_id):
    next_patient = Appointment.query.filter_by(slot_id=slot_id, status='booked').order_by(Appointment.created_at).first()
    if not next_patient:
        return jsonify({"error": "No patients in queue"}), 404
        
    next_patient.status = 'in_progress'
    db.session.commit()
    
    # --- EXTERNAL SERVICE INTEGRATION ---
    student_name = next_patient.student.name
    student_phone = next_patient.student.phone
    
    if student_phone:
        sms_message = f"Hello {student_name}, it is your turn at the USTED Clinic. Please proceed to Room 1."
        send_sms(student_phone, sms_message)
    else:
        print(f" {student_name} has no phone number registered.")
    # ------------------------------------

    return jsonify({"message": "Patient called", "appointment_id": next_patient.id}), 200

@staff_bp.route('/served/<int:appointment_id>', methods=['POST'])
def mark_served(appointment_id):
    appt = db.session.get(Appointment, appointment_id)
    if not appt:
        return jsonify({"error": "Appointment not found"}), 404
    appt.status = 'served'
    db.session.commit()
    return jsonify({"message": "Patient served"}), 200