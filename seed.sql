USE course_db;

INSERT INTO courses (title, description, coverimage, instructor, category, rating, price) VALUES
(
  'Flutter for Beginners',
  'Learn Flutter from scratch and build beautiful mobile apps.',
  'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500',
  'John Smith',
  'Mobile Development',
  4.8,
  499.00
),
(
  'Node.js & Express API Development',
  'Build RESTful APIs with Node.js, Express, and MySQL.',
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500',
  'Sarah Johnson',
  'Backend Development',
  4.7,
  599.00
),
(
  'UI/UX Design Fundamentals',
  'Master the principles of user interface and experience design.',
  'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500',
  'Emily Chen',
  'Design',
  4.5,
  399.00
),
(
  'Python Data Science Bootcamp',
  'Complete data science course with Python, Pandas, and Machine Learning.',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500',
  'Dr. Michael Lee',
  'Data Science',
  4.9,
  799.00
),
(
  'React Native Mobile Development',
  'Build cross-platform mobile apps using React Native.',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500',
  'Alex Turner',
  'Mobile Development',
  4.6,
  549.00
);
```

---

### `.env` (template)
```
PORT=3333
DB_HOST=your-tidb-host.gateway.prod.aws.tidbcloud.com
DB_PORT=4000
DB_USERNAME=your_username.root
DB_PASSWORD=your_password
DB_DATABASE=course_db
DB_SSL=true