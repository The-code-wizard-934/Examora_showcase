export interface Question {
  question_id: number;
  question_text: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  correct_option: number; // 1 to 4
}

export interface Exam {
  exam_id: number;
  title: string;
  description: string;
  subject: string;
  time_limit: number; // in minutes (0 = no limit)
  active_flag: boolean;
  questions: Question[];
}

export interface StudentResult {
  student_id: string;
  name: string;
  class_name: string;
  marks: number;
  total_marks: number;
  duration_seconds: number;
  completed: boolean;
  violations: number;
  start_time: string;
  end_time: string;
}

export interface DeveloperContact {
  primaryEmail: string;
  alternativeEmail: string;
  phone: string;
  name: string;
}
