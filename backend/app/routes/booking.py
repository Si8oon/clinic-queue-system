from flask import Blueprint, request, jsonify
from app import db
from app.models import Slot, Appointment, User
from flask_jwt_extended import jwt_required, get_jwt_identity

booking_bp = Blueprint('booking', __name__)

@booking_bp.route('/book', methods=['POST'])
@jwt_required()
def book_appointment():
    user_id = int(get_jwt_identity())
    data = request.json
    slot_id = data.get('slot_id')
    reason = data.get('reason', 'General Checkup')
    notes = data.get('notes', '')

    try:
        # --- NEW RULE: Check if they already have an active ticket ---
        existing_appt = Appointment.query.filter_by(user_id=user_id).filter(
            Appointment.status.in_(['booked', 'in_progress'])
        ).first()
        
        if existing_appt:
            return jsonify({"error": "You already have an active appointment in the queue."}), 400
        # -------------------------------------------------------------

        slot = db.session.query(Slot).filter_by(id=slot_id).with_for_update().first()
        if not slot:
            return jsonify({"error": "Slot not found"}), 404
            
        current_bookings = Appointment.query.filter_by(slot_id=slot_id).count()
        if current_bookings >= slot.capacity:
            return jsonify({"error": "Slot is full"}), 409

        new_appt = Appointment(user_id=user_id, slot_id=slot_id, reason=reason, symptom_notes=notes)
        db.session.add(new_appt)
        db.session.commit()
        
        user = db.session.get(User, user_id)
        return jsonify({
            "message": "Booked successfully", 
            "appointment_id": new_appt.id,
            "name": user.name
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500