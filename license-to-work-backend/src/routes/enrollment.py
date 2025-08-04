from flask import Blueprint, request, jsonify
from src.models.enrollment import db, Enrollment
from flask_cors import cross_origin

enrollment_bp = Blueprint('enrollment', __name__)

@enrollment_bp.route('/enroll', methods=['POST'])
@cross_origin()
def create_enrollment():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['name', 'email', 'phone']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'{field} is required'}), 400
        
        # Create new enrollment
        enrollment = Enrollment(
            name=data['name'],
            email=data['email'],
            phone=data['phone'],
            source=data.get('source', '')
        )
        
        db.session.add(enrollment)
        db.session.commit()
        
        return jsonify({
            'message': 'Enrollment submitted successfully!',
            'enrollment': enrollment.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'An error occurred while processing your enrollment'}), 500

@enrollment_bp.route('/enrollments', methods=['GET'])
@cross_origin()
def get_enrollments():
    try:
        enrollments = Enrollment.query.order_by(Enrollment.created_at.desc()).all()
        return jsonify({
            'enrollments': [enrollment.to_dict() for enrollment in enrollments]
        }), 200
    except Exception as e:
        return jsonify({'error': 'An error occurred while fetching enrollments'}), 500

