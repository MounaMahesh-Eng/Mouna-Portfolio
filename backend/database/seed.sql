INSERT INTO profile (id, full_name, headline, email, github_url, linkedin_url, graduation_year)
VALUES ('owner', 'Mouna Mahesh', 'Aspiring Software Developer | AI/ML Enthusiast | MCA Student', '1mouna.mahesh@gmail.com', 'https://github.com/MounaMahesh-Eng', 'https://www.linkedin.com/in/mouna-m-5b77572a6', NULL)
ON CONFLICT (id) DO UPDATE SET full_name = EXCLUDED.full_name, headline = EXCLUDED.headline,
    email = EXCLUDED.email, github_url = EXCLUDED.github_url, linkedin_url = EXCLUDED.linkedin_url,
    graduation_year = EXCLUDED.graduation_year, updated_at = now();

INSERT INTO education (id, profile_id, degree, institution, status, graduation_year) VALUES
('mca', 'owner', 'Master of Computer Applications', 'National College, Bangalore', 'Currently pursuing', NULL),
('bca', 'owner', 'Bachelor of Computer Applications', 'Maharani''s Science College for Women, Mysore', 'Completed', 2022)
ON CONFLICT (id) DO UPDATE SET degree = EXCLUDED.degree, institution = EXCLUDED.institution,
    status = EXCLUDED.status, graduation_year = EXCLUDED.graduation_year;

INSERT INTO skills (id, name, category) VALUES
('python', 'Python', 'Programming'), ('java', 'Java', 'Programming'), ('c', 'C', 'Programming'),
('html', 'HTML', 'Frontend'), ('css', 'CSS', 'Frontend'), ('javascript', 'JavaScript', 'Frontend'), ('sql', 'SQL', 'Database')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, category = EXCLUDED.category;

INSERT INTO projects (id, name, description, category, technologies, github_url, demo_url) VALUES
('gesture-home-automation', 'Optimise Hand Gesture-Based Home Automation for People with Limited Mobility', 'An accessibility-focused academic project using hand gestures to control household appliances, including lights and fans, with image processing and IoT.', 'Academic Projects', ARRAY['Python', 'OpenCV', 'TensorFlow', 'Image Processing', 'IoT'], NULL, NULL),
('bmw-website-clone', 'BMW Website Clone', 'Frontend website recreation inspired by BMW''s automotive website.', 'Web Development', ARRAY['HTML', 'CSS'], NULL, NULL),
('netflix-website-clone', 'Netflix Website Clone', 'Frontend website recreation inspired by Netflix''s streaming platform.', 'Web Development', ARRAY['HTML', 'CSS'], NULL, NULL)
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description,
    category = EXCLUDED.category, technologies = EXCLUDED.technologies,
    github_url = EXCLUDED.github_url, demo_url = EXCLUDED.demo_url, updated_at = now();
