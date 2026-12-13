import React, { useState } from 'react';
import { GraduationCap, Printer, Award, PlusCircle } from 'lucide-react';

export default function AcademicRecordsView({ student, tenant, role }) {
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Mathematics', coeff: 4, mark: 15.5, teacher: 'M. Samuel Etoundi', remark: 'Very Good' },
    { id: 2, name: 'Physics & Chemistry', coeff: 4, mark: 14.0, teacher: 'Mme. Beatrice Kam', remark: 'Good Work' },
    { id: 3, name: 'French Language', coeff: 3, mark: 13.5, teacher: 'M