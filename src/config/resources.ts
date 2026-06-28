export type Field = {
  name: string
  label: string
  type?: 'text' | 'number' | 'date' | 'time' | 'datetime-local' | 'textarea' | 'select'
  required?: boolean
  options?: Array<{ label: string; value: string }>
}
export type ResourceConfig = { title: string; singular: string; description: string; fields: Field[]; columns: string[] }

export const resources: Record<string, ResourceConfig> = {
  students: { title: 'Students', singular: 'student', description: 'Admissions, enrollment and academic placement', columns: ['admission_no', 'roll_no', 'class_id', 'section_id', 'status'], fields: [
    { name: 'user_id', label: 'User ID', type: 'number', required: true }, { name: 'admission_no', label: 'Admission no.', required: true },
    { name: 'roll_no', label: 'Roll no.' }, { name: 'class_id', label: 'Class ID', type: 'number' }, { name: 'section_id', label: 'Section ID', type: 'number' },
    { name: 'dob', label: 'Date of birth', type: 'date' }, { name: 'gender', label: 'Gender' }, { name: 'admission_date', label: 'Admission date', type: 'date' },
  ]},
  teachers: { title: 'Teachers', singular: 'teacher', description: 'Faculty profiles and department assignments', columns: ['employee_id', 'department_id', 'qualification', 'joining_date'], fields: [
    { name: 'user_id', label: 'User ID', type: 'number', required: true }, { name: 'employee_id', label: 'Employee ID', required: true },
    { name: 'department_id', label: 'Department ID', type: 'number' }, { name: 'qualification', label: 'Qualification' }, { name: 'joining_date', label: 'Joining date', type: 'date' },
  ]},
  staff: { title: 'Staff', singular: 'staff member', description: 'Non-teaching staff and employment details', columns: ['employee_id', 'designation', 'department_id', 'joining_date'], fields: [
    { name: 'user_id', label: 'User ID', type: 'number', required: true }, { name: 'employee_id', label: 'Employee ID', required: true },
    { name: 'designation', label: 'Designation', required: true }, { name: 'department_id', label: 'Department ID', type: 'number' },
  ]},
  parents: { title: 'Parents', singular: 'parent', description: 'Guardian profiles linked to enrolled students', columns: ['user_id', 'occupation', 'address'], fields: [
    { name: 'user_id', label: 'User ID', type: 'number', required: true }, { name: 'occupation', label: 'Occupation' }, { name: 'address', label: 'Address', type: 'textarea' },
  ]},
  admissions: { title: 'Admission applications', singular: 'application', description: 'Review, approve and convert public applications', columns: ['reference', 'student_name', 'guardian_name', 'phone', 'status'], fields: [
    { name: 'student_name', label: 'Student name', required: true }, { name: 'guardian_name', label: 'Guardian name', required: true },
    { name: 'phone', label: 'Phone', required: true }, { name: 'email', label: 'Email' }, { name: 'class_id', label: 'Class ID', type: 'number' },
    { name: 'status', label: 'Application status', type: 'select', options: [{ label: 'Submitted', value: 'submitted' }, { label: 'Under review', value: 'review' }, { label: 'Approved', value: 'approved' }, { label: 'Rejected', value: 'rejected' }] },
    { name: 'review_notes', label: 'Review notes', type: 'textarea' },
  ]},
  sessions: { title: 'Academic sessions', singular: 'session', description: 'Session dates, current year and archive status', columns: ['name', 'starts_on', 'ends_on', 'is_current', 'status'], fields: [
    { name: 'name', label: 'Session name', required: true }, { name: 'starts_on', label: 'Starts on', type: 'date', required: true }, { name: 'ends_on', label: 'Ends on', type: 'date', required: true },
    { name: 'is_current', label: 'Current session', type: 'select', options: [{ label: 'No', value: '0' }, { label: 'Yes', value: '1' }] },
    { name: 'status', label: 'Status', type: 'select', options: [{ label: 'Active', value: 'active' }, { label: 'Archived', value: 'archived' }] },
  ]},
  classes: { title: 'Classes', singular: 'class', description: 'Class and grade structure', columns: ['name', 'code', 'sort_order'], fields: [
    { name: 'name', label: 'Class name', required: true }, { name: 'code', label: 'Code' }, { name: 'sort_order', label: 'Sort order', type: 'number' },
  ]},
  sections: { title: 'Sections', singular: 'section', description: 'Class sections and class-teacher assignment', columns: ['school_class_id', 'name', 'class_teacher_id'], fields: [
    { name: 'school_class_id', label: 'Class ID', type: 'number', required: true }, { name: 'name', label: 'Section name', required: true },
    { name: 'class_teacher_id', label: 'Class teacher user ID', type: 'number' },
  ]},
  subjects: { title: 'Subjects', singular: 'subject', description: 'Subject catalog and assessment type', columns: ['name', 'code', 'type'], fields: [
    { name: 'name', label: 'Subject name', required: true }, { name: 'code', label: 'Code', required: true },
    { name: 'type', label: 'Type', type: 'select', options: [{ label: 'Theory', value: 'theory' }, { label: 'Practical', value: 'practical' }] },
  ]},
  departments: { title: 'Departments', singular: 'department', description: 'Teaching and operational departments', columns: ['name', 'code'], fields: [
    { name: 'name', label: 'Department name', required: true }, { name: 'code', label: 'Code' },
  ]},
  attendance: { title: 'Attendance', singular: 'attendance record', description: 'Daily student and staff attendance', columns: ['attendee_type', 'attendee_id', 'date', 'status', 'remark'], fields: [
    { name: 'attendee_type', label: 'Type', required: true }, { name: 'attendee_id', label: 'Student / staff ID', type: 'number', required: true },
    { name: 'date', label: 'Date', type: 'date', required: true }, { name: 'status', label: 'Status', type: 'select', required: true, options: [
      { label: 'Present', value: 'present' }, { label: 'Absent', value: 'absent' }, { label: 'Late', value: 'late' }, { label: 'Leave', value: 'leave' },
    ] }, { name: 'remark', label: 'Remark' },
  ]},
  exams: { title: 'Examinations', singular: 'exam', description: 'Exam setup, marks lifecycle and publication', columns: ['name', 'starts_on', 'ends_on', 'status'], fields: [
    { name: 'academic_session_id', label: 'Session ID', type: 'number', required: true }, { name: 'name', label: 'Exam name', required: true },
    { name: 'starts_on', label: 'Starts on', type: 'date', required: true }, { name: 'ends_on', label: 'Ends on', type: 'date', required: true },
    { name: 'status', label: 'Status', type: 'select', options: [{ label: 'Draft', value: 'draft' }, { label: 'Pending review', value: 'pending' }, { label: 'Published', value: 'published' }] },
  ]},
  marks: { title: 'Marks & results', singular: 'marks record', description: 'Marks entry, review and result publication', columns: ['exam_id', 'student_id', 'subject_id', 'marks', 'maximum_marks', 'status'], fields: [
    { name: 'exam_id', label: 'Exam ID', type: 'number', required: true }, { name: 'student_id', label: 'Student ID', type: 'number', required: true },
    { name: 'subject_id', label: 'Subject ID', type: 'number', required: true }, { name: 'marks', label: 'Marks obtained', type: 'number', required: true },
    { name: 'maximum_marks', label: 'Maximum marks', type: 'number', required: true }, { name: 'remarks', label: 'Remarks', type: 'textarea' },
    { name: 'status', label: 'Status', type: 'select', options: [{ label: 'Pending', value: 'pending' }, { label: 'Approved', value: 'approved' }, { label: 'Published', value: 'published' }] },
  ]},
  homework: { title: 'Homework', singular: 'assignment', description: 'Assignments, due dates and submissions', columns: ['title', 'class_id', 'subject_id', 'assigned_on', 'due_on'], fields: [
    { name: 'title', label: 'Title', required: true }, { name: 'description', label: 'Description', type: 'textarea', required: true },
    { name: 'class_id', label: 'Class ID', type: 'number', required: true }, { name: 'subject_id', label: 'Subject ID', type: 'number', required: true },
    { name: 'teacher_id', label: 'Teacher ID', type: 'number', required: true }, { name: 'assigned_on', label: 'Assigned on', type: 'date', required: true }, { name: 'due_on', label: 'Due on', type: 'date', required: true },
  ]},
  'homework-submissions': { title: 'Homework submissions', singular: 'submission', description: 'Student submissions, grading and teacher feedback', columns: ['homework_id', 'student_id', 'submitted_at', 'grade', 'feedback'], fields: [
    { name: 'homework_id', label: 'Homework ID', type: 'number', required: true }, { name: 'student_id', label: 'Student ID', type: 'number', required: true },
    { name: 'answer', label: 'Answer', type: 'textarea' }, { name: 'attachment', label: 'Attachment path' },
    { name: 'submitted_at', label: 'Submitted at', type: 'datetime-local' }, { name: 'grade', label: 'Grade', type: 'number' }, { name: 'feedback', label: 'Feedback', type: 'textarea' },
  ]},
  'fee-structures': { title: 'Fee structures', singular: 'fee structure', description: 'Fee heads, class amounts, frequency and due dates', columns: ['name', 'class_id', 'amount', 'frequency', 'due_on'], fields: [
    { name: 'academic_session_id', label: 'Session ID', type: 'number', required: true }, { name: 'class_id', label: 'Class ID', type: 'number' },
    { name: 'name', label: 'Fee head', required: true }, { name: 'amount', label: 'Amount', type: 'number', required: true },
    { name: 'frequency', label: 'Frequency', type: 'select', options: [{ label: 'Once', value: 'once' }, { label: 'Monthly', value: 'monthly' }, { label: 'Quarterly', value: 'quarterly' }, { label: 'Annual', value: 'annual' }] },
    { name: 'due_on', label: 'Due on', type: 'date', required: true },
  ]},
  'fee-invoices': { title: 'Fee invoices', singular: 'invoice', description: 'Offline fee dues, concessions and collection status', columns: ['invoice_no', 'student_id', 'amount', 'paid_amount', 'due_on', 'status'], fields: [
    { name: 'invoice_no', label: 'Invoice no.', required: true }, { name: 'student_id', label: 'Student ID', type: 'number', required: true },
    { name: 'fee_structure_id', label: 'Fee structure ID', type: 'number' }, { name: 'amount', label: 'Amount', type: 'number', required: true },
    { name: 'discount', label: 'Discount', type: 'number' }, { name: 'paid_amount', label: 'Paid amount', type: 'number' },
    { name: 'due_on', label: 'Due on', type: 'date', required: true },
    { name: 'status', label: 'Status', type: 'select', options: [{ label: 'Unpaid', value: 'unpaid' }, { label: 'Partial', value: 'partial' }, { label: 'Paid', value: 'paid' }, { label: 'Overdue', value: 'overdue' }] },
  ]},
  'fee-payments': { title: 'Fee collections', singular: 'payment', description: 'Cash, cheque and bank-transfer receipts (payment gateways excluded)', columns: ['receipt_no', 'fee_invoice_id', 'amount', 'method', 'paid_at'], fields: [
    { name: 'receipt_no', label: 'Receipt no.', required: true }, { name: 'fee_invoice_id', label: 'Invoice ID', type: 'number', required: true },
    { name: 'amount', label: 'Amount', type: 'number', required: true }, { name: 'method', label: 'Method' }, { name: 'paid_at', label: 'Paid at', type: 'datetime-local', required: true },
  ]},
  'leave-requests': { title: 'Leave requests', singular: 'leave request', description: 'Student and staff approval workflows', columns: ['applicant_type', 'applicant_id', 'leave_type', 'starts_on', 'ends_on', 'status'], fields: [
    { name: 'applicant_type', label: 'Applicant type', required: true }, { name: 'applicant_id', label: 'Applicant ID', type: 'number', required: true },
    { name: 'leave_type', label: 'Leave type' }, { name: 'starts_on', label: 'Starts on', type: 'date', required: true },
    { name: 'ends_on', label: 'Ends on', type: 'date', required: true }, { name: 'reason', label: 'Reason', type: 'textarea', required: true },
    { name: 'status', label: 'Decision', type: 'select', options: [{ label: 'Pending', value: 'pending' }, { label: 'Approved', value: 'approved' }, { label: 'Rejected', value: 'rejected' }] },
  ]},
  'book-loans': { title: 'Book issue & return', singular: 'book loan', description: 'Circulation, return dates and overdue fines', columns: ['book_id', 'student_id', 'issued_on', 'due_on', 'returned_on', 'status', 'fine'], fields: [
    { name: 'book_id', label: 'Book ID', type: 'number', required: true }, { name: 'student_id', label: 'Student ID', type: 'number', required: true },
    { name: 'issued_on', label: 'Issued on', type: 'date', required: true }, { name: 'due_on', label: 'Due on', type: 'date', required: true },
    { name: 'returned_on', label: 'Returned on', type: 'date' }, { name: 'fine', label: 'Fine', type: 'number' },
    { name: 'status', label: 'Status', type: 'select', options: [{ label: 'Issued', value: 'issued' }, { label: 'Returned', value: 'returned' }, { label: 'Overdue', value: 'overdue' }] },
  ]},
  vehicles: { title: 'Vehicles & drivers', singular: 'vehicle', description: 'Fleet records, capacity, drivers and route assignment', columns: ['registration_no', 'model', 'capacity', 'driver_name', 'route_id', 'status'], fields: [
    { name: 'registration_no', label: 'Registration no.', required: true }, { name: 'model', label: 'Model' }, { name: 'capacity', label: 'Capacity', type: 'number', required: true },
    { name: 'driver_name', label: 'Driver name' }, { name: 'driver_phone', label: 'Driver phone' }, { name: 'route_id', label: 'Route ID', type: 'number' },
    { name: 'status', label: 'Status', type: 'select', options: [{ label: 'Active', value: 'active' }, { label: 'Maintenance', value: 'maintenance' }, { label: 'Inactive', value: 'inactive' }] },
  ]},
  'hostel-allocations': { title: 'Hostel allocations', singular: 'allocation', description: 'Student room allocation and vacancy history', columns: ['room_id', 'student_id', 'allocated_on', 'vacated_on', 'status'], fields: [
    { name: 'room_id', label: 'Room ID', type: 'number', required: true }, { name: 'student_id', label: 'Student ID', type: 'number', required: true },
    { name: 'allocated_on', label: 'Allocated on', type: 'date', required: true }, { name: 'vacated_on', label: 'Vacated on', type: 'date' },
    { name: 'status', label: 'Status', type: 'select', options: [{ label: 'Active', value: 'active' }, { label: 'Vacated', value: 'vacated' }] },
  ]},
}

const generic: Record<string, ResourceConfig> = {
  timetable: { title: 'Timetable', singular: 'period', description: 'Class and teacher schedules', columns: ['day', 'starts_at', 'ends_at', 'class_id', 'subject_id'], fields: [
    { name: 'class_id', label: 'Class ID', type: 'number', required: true }, { name: 'section_id', label: 'Section ID', type: 'number', required: true },
    { name: 'subject_id', label: 'Subject ID', type: 'number', required: true }, { name: 'teacher_id', label: 'Teacher ID', type: 'number', required: true },
    { name: 'day', label: 'Day', type: 'select', required: true, options: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].map((value) => ({ label: value, value })) },
    { name: 'starts_at', label: 'Starts at', type: 'time', required: true }, { name: 'ends_at', label: 'Ends at', type: 'time', required: true }, { name: 'room', label: 'Room' },
  ] },
  payroll: { title: 'Payroll', singular: 'payroll record', description: 'Salary processing and payslips', columns: ['user_id', 'month', 'basic', 'net_amount', 'status'], fields: [
    { name: 'user_id', label: 'Staff user ID', type: 'number', required: true }, { name: 'month', label: 'Month (YYYY-MM)', required: true },
    { name: 'basic', label: 'Basic salary', type: 'number', required: true }, { name: 'allowances', label: 'Allowances', type: 'number' },
    { name: 'deductions', label: 'Deductions', type: 'number' }, { name: 'net_amount', label: 'Net amount', type: 'number', required: true },
    { name: 'status', label: 'Status', type: 'select', options: [{ label: 'Draft', value: 'draft' }, { label: 'Processed', value: 'processed' }, { label: 'Paid', value: 'paid' }] },
    { name: 'paid_on', label: 'Paid on', type: 'date' },
  ] },
  books: { title: 'Library catalog', singular: 'book', description: 'Catalog, availability, issue and returns', columns: ['accession_no', 'title', 'author', 'available_copies'], fields: [
    { name: 'accession_no', label: 'Accession no.', required: true }, { name: 'isbn', label: 'ISBN' }, { name: 'title', label: 'Title', required: true },
    { name: 'author', label: 'Author', required: true }, { name: 'category', label: 'Category' }, { name: 'total_copies', label: 'Total copies', type: 'number' },
    { name: 'available_copies', label: 'Available copies', type: 'number' }, { name: 'shelf', label: 'Shelf' },
  ] },
  'transport-routes': { title: 'Transport routes', singular: 'route', description: 'Routes, stops, vehicles and student mapping', columns: ['name', 'code', 'fee'], fields: [
    { name: 'name', label: 'Route name', required: true }, { name: 'code', label: 'Code', required: true },
    { name: 'stops', label: 'Stops (JSON array)', type: 'textarea', required: true }, { name: 'fee', label: 'Monthly fee', type: 'number' },
  ] },
  'hostel-rooms': { title: 'Hostel rooms', singular: 'room', description: 'Room inventory, capacity and allocation', columns: ['hostel', 'room_no', 'capacity', 'occupied'], fields: [
    { name: 'hostel', label: 'Hostel / block', required: true }, { name: 'room_no', label: 'Room no.', required: true }, { name: 'type', label: 'Room type' },
    { name: 'capacity', label: 'Capacity', type: 'number', required: true }, { name: 'occupied', label: 'Occupied beds', type: 'number' }, { name: 'fee', label: 'Monthly fee', type: 'number' },
  ] },
  inventory: { title: 'Inventory', singular: 'item', description: 'Assets, stock levels and procurement', columns: ['sku', 'name', 'category', 'quantity'], fields: [
    { name: 'sku', label: 'SKU', required: true }, { name: 'name', label: 'Item name', required: true }, { name: 'category', label: 'Category' },
    { name: 'quantity', label: 'Quantity', type: 'number' }, { name: 'reorder_level', label: 'Reorder level', type: 'number' },
    { name: 'unit_cost', label: 'Unit cost', type: 'number' }, { name: 'location', label: 'Location' },
  ] },
  messages: { title: 'Messages', singular: 'message', description: 'Direct messages, broadcasts and delivery channels', columns: ['subject', 'recipient_type', 'status', 'created_at'], fields: [
    { name: 'recipient_type', label: 'Audience', required: true }, { name: 'recipient_ids', label: 'Recipient IDs (JSON array)', type: 'textarea' },
    { name: 'subject', label: 'Subject', required: true }, { name: 'body', label: 'Message', type: 'textarea', required: true },
    { name: 'channels', label: 'Channels (JSON array)', type: 'textarea' }, { name: 'scheduled_at', label: 'Schedule for', type: 'datetime-local' },
  ] },
  'calendar-events': { title: 'School calendar', singular: 'event', description: 'Holidays, exams, events and PTMs', columns: ['title', 'type', 'starts_at', 'ends_at'], fields: [
    { name: 'title', label: 'Event title', required: true }, { name: 'type', label: 'Type', type: 'select', required: true, options: ['Holiday','Exam','Event','PTM'].map((value) => ({ label: value, value })) },
    { name: 'starts_at', label: 'Starts at', type: 'datetime-local', required: true }, { name: 'ends_at', label: 'Ends at', type: 'datetime-local', required: true },
    { name: 'description', label: 'Description', type: 'textarea' },
  ] },
  documents: { title: 'Documents', singular: 'document', description: 'Secure uploads and verification status', columns: ['name', 'type', 'status', 'expires_on'], fields: [
    { name: 'documentable_type', label: 'Owner type', required: true }, { name: 'documentable_id', label: 'Owner ID', type: 'number', required: true },
    { name: 'type', label: 'Document type', required: true }, { name: 'name', label: 'Document name', required: true }, { name: 'path', label: 'Storage path', required: true },
    { name: 'expires_on', label: 'Expires on', type: 'date' }, { name: 'status', label: 'Verification', type: 'select', options: [{ label: 'Pending', value: 'pending' }, { label: 'Verified', value: 'verified' }, { label: 'Rejected', value: 'rejected' }] },
  ] },
  'id-cards': { title: 'ID cards', singular: 'ID card', description: 'Digital QR cards for students and staff', columns: ['cardable_type', 'cardable_id', 'uuid', 'expires_on'], fields: [
    { name: 'cardable_type', label: 'Owner type', required: true }, { name: 'cardable_id', label: 'Owner ID', type: 'number', required: true },
    { name: 'template', label: 'Template' }, { name: 'expires_on', label: 'Expires on', type: 'date' },
  ] },
  visitors: { title: 'Visitor log', singular: 'visitor', description: 'Check-in, check-out and gate passes', columns: ['name', 'purpose', 'gate_pass_no', 'checked_in_at'], fields: [
    { name: 'name', label: 'Visitor name', required: true }, { name: 'phone', label: 'Phone' }, { name: 'purpose', label: 'Purpose', required: true },
    { name: 'person_to_meet', label: 'Person to meet' }, { name: 'checked_in_at', label: 'Checked in at', type: 'datetime-local', required: true },
    { name: 'checked_out_at', label: 'Checked out at', type: 'datetime-local' }, { name: 'gate_pass_no', label: 'Gate pass no.', required: true },
  ] },
  certificates: { title: 'Certificates', singular: 'certificate', description: 'Transfer, bonafide and character certificates', columns: ['certificate_no', 'student_id', 'type', 'issued_on'], fields: [
    { name: 'certificate_no', label: 'Certificate no.', required: true }, { name: 'student_id', label: 'Student ID', type: 'number', required: true },
    { name: 'type', label: 'Type', type: 'select', required: true, options: ['Transfer','Bonafide','Character'].map((value) => ({ label: value, value: value.toLowerCase() })) },
    { name: 'issued_on', label: 'Issued on', type: 'date', required: true },
  ] },
}

Object.assign(resources, generic)
