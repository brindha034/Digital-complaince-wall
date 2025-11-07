-- ============================================
-- MySQL Queries for Digital Complaint Wall
-- ============================================

-- 1. Connect to MySQL and select the database
USE complaince_wall;

-- 2. Show all tables in the database
SHOW TABLES;

-- 3. View all users
SELECT * FROM users;

-- 4. View users with formatted output
SELECT 
    id,
    name,
    email,
    role,
    createdAt
FROM users
ORDER BY createdAt DESC;

-- 5. View all complaints
SELECT * FROM complaints;

-- 6. View complaints with formatted output
SELECT 
    id,
    complaintNumber,
    category,
    priority,
    status,
    studentId,
    createdAt,
    updatedAt
FROM complaints
ORDER BY createdAt DESC;

-- 7. View complaints with user information (JOIN)
SELECT 
    c.id,
    c.complaintNumber,
    c.category,
    c.description,
    c.priority,
    c.status,
    c.adminNote,
    u.name AS studentName,
    u.email AS studentEmail,
    c.createdAt,
    c.updatedAt
FROM complaints c
LEFT JOIN users u ON c.studentId = u.id
ORDER BY c.createdAt DESC;

-- 8. Count complaints by status
SELECT 
    status,
    COUNT(*) AS count
FROM complaints
GROUP BY status;

-- 9. Count complaints by category
SELECT 
    category,
    COUNT(*) AS count
FROM complaints
GROUP BY category
ORDER BY count DESC;

-- 10. Count complaints by priority
SELECT 
    priority,
    COUNT(*) AS count
FROM complaints
GROUP BY priority
ORDER BY 
    CASE priority
        WHEN 'High' THEN 1
        WHEN 'Medium' THEN 2
        WHEN 'Low' THEN 3
    END;

-- 11. View complaints with file attachments
SELECT 
    id,
    complaintNumber,
    category,
    file->>'$.filename' AS filename,
    file->>'$.originalName' AS originalName,
    file->>'$.mimetype' AS mimetype,
    file->>'$.size' AS fileSize
FROM complaints
WHERE file IS NOT NULL;

-- 12. View complaints by a specific student (replace STUDENT_ID with actual ID)
SELECT 
    c.*,
    u.name AS studentName,
    u.email AS studentEmail
FROM complaints c
LEFT JOIN users u ON c.studentId = u.id
WHERE c.studentId = 1  -- Replace 1 with actual student ID
ORDER BY c.createdAt DESC;

-- 13. View complaints with contact information
SELECT 
    complaintNumber,
    category,
    priority,
    status,
    contactEmail,
    contactPhone,
    createdAt
FROM complaints
WHERE contactEmail IS NOT NULL OR contactPhone IS NOT NULL;

-- 14. View admin users
SELECT 
    id,
    name,
    email,
    createdAt
FROM users
WHERE role = 'admin';

-- 15. View student users
SELECT 
    id,
    name,
    email,
    createdAt
FROM users
WHERE role = 'student';

-- 16. View recent complaints (last 10)
SELECT 
    complaintNumber,
    category,
    priority,
    status,
    createdAt
FROM complaints
ORDER BY createdAt DESC
LIMIT 10;

-- 17. View complaints resolved today
SELECT 
    complaintNumber,
    category,
    priority,
    adminNote,
    updatedAt
FROM complaints
WHERE status = 'Resolved'
    AND DATE(updatedAt) = CURDATE();

-- 18. View structure of users table
DESCRIBE users;

-- 19. View structure of complaints table
DESCRIBE complaints;

-- 20. Count total records
SELECT 
    'Users' AS table_name,
    COUNT(*) AS total_records
FROM users
UNION ALL
SELECT 
    'Complaints' AS table_name,
    COUNT(*) AS total_records
FROM complaints;



