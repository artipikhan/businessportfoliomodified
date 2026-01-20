from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from datetime import datetime

def create_lab8_doc():
    """Create Lab 8 documentation with screenshot placeholders"""
    doc = Document()
    
    # Add title
    title = doc.add_heading('Lab 8: HTML, CSS & JavaScript', 0)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    
    # Add date
    date_para = doc.add_paragraph(f'Date: {datetime.now().strftime("%B %d, %Y")}')
    date_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
    date_para.runs[0].font.size = Pt(11)
    
    # Add student info
    doc.add_heading('Student Information', level=2)
    doc.add_paragraph('Name: ___________________________________')
    doc.add_paragraph('Roll Number: ___________________________________')
    doc.add_paragraph('Email: artipikhan8@gmail.com')
    
    # Add objective
    doc.add_heading('Objective', level=2)
    doc.add_paragraph(
        'To create a responsive business portfolio website using HTML5, CSS3, and JavaScript ES6+ '
        'without any framework dependencies. The website demonstrates proper responsive design, '
        'smooth navigation, and interactive features.'
    )
    
    # Add technologies used
    doc.add_heading('Technologies Used', level=2)
    technologies = doc.add_paragraph()
    technologies.add_run('• HTML5 - Semantic markup and structure\n')
    technologies.add_run('• CSS3 - Responsive design with Flexbox and Grid\n')
    technologies.add_run('• JavaScript ES6+ - Interactive features and DOM manipulation\n')
    technologies.add_run('• Responsive Design - Mobile-first approach')
    
    # Add website features
    doc.add_heading('Website Features', level=2)
    features = doc.add_paragraph()
    features.add_run('1. Responsive Layout\n')
    features.add_run('   - Mobile-first design approach\n')
    features.add_run('   - Breakpoints: 480px (mobile), 768px (tablet), 1200px (desktop)\n\n')
    features.add_run('2. Navigation\n')
    features.add_run('   - Sticky header with gradient background\n')
    features.add_run('   - Hamburger menu for mobile devices\n')
    features.add_run('   - Smooth scroll navigation\n\n')
    features.add_run('3. Interactive Components\n')
    features.add_run('   - Mobile menu toggle with animation\n')
    features.add_run('   - Contact form with validation\n')
    features.add_run('   - LocalStorage integration for form submissions\n\n')
    features.add_run('4. Professional Design\n')
    features.add_run('   - Gradient color scheme (#667eea to #764ba2)\n')
    features.add_run('   - Hover animations and transitions\n')
    features.add_run('   - Card-based layouts with shadows')
    
    # Add sections overview
    doc.add_heading('Website Sections', level=2)
    sections = [
        ('Header & Navigation', 'Sticky header with logo and navigation links'),
        ('Hero Section', 'Eye-catching landing area with CTA button'),
        ('Services', 'Grid of 6 service offerings'),
        ('Portfolio', 'Showcase of 6 completed projects'),
        ('Testimonials', '3 client reviews with ratings'),
        ('Contact Form', 'Contact information and message form'),
        ('Footer', 'Company information and links'),
    ]
    
    for section_name, description in sections:
        p = doc.add_paragraph()
        p.add_run(section_name).bold = True
        p.add_run(f' - {description}')
    
    # Add screenshot placeholders
    doc.add_page_break()
    doc.add_heading('Website Screenshots', level=1)
    
    screenshots = [
        ('Full Website - Desktop View', 'Screenshot of the entire website on desktop (1200px+ width)'),
        ('Hero Section', 'Screenshot of the hero section with title and CTA button'),
        ('Services Section', 'Screenshot of the 6 service cards in grid layout'),
        ('Portfolio Section', 'Screenshot of the 6 portfolio items'),
        ('Testimonials Section', 'Screenshot of client testimonials'),
        ('Contact Form', 'Screenshot of the contact form section'),
        ('Mobile View - Hero', 'Screenshot of hero section on mobile device'),
        ('Mobile View - Menu', 'Screenshot of hamburger menu on mobile'),
        ('Form Submission', 'Screenshot showing successful form submission message'),
    ]
    
    for i, (title, description) in enumerate(screenshots, 1):
        doc.add_heading(f'{i}. {title}', level=2)
        doc.add_paragraph(description)
        
        # Add placeholder for screenshot
        placeholder = doc.add_paragraph()
        placeholder.add_run('📸 Screenshot Placeholder').bold = True
        placeholder.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
        
        # Add space for image
        doc.add_paragraph('\n' * 3)
        
        doc.add_paragraph('_' * 80)
        doc.add_paragraph()
    
    # Add code snippets section
    doc.add_page_break()
    doc.add_heading('Key Code Snippets', level=1)
    
    doc.add_heading('HTML Structure Example', level=2)
    code_para = doc.add_paragraph()
    code_para.add_run('<!-- Hero Section -->\n').font.name = 'Courier New'
    code_para.add_run('<section id="home" class="hero">\n').font.name = 'Courier New'
    code_para.add_run('  <div class="container">\n').font.name = 'Courier New'
    code_para.add_run('    <div class="hero-content">\n').font.name = 'Courier New'
    code_para.add_run('      <h1>Welcome to Growth Garage</h1>\n').font.name = 'Courier New'
    code_para.add_run('      <p>Your Partner in Digital Success</p>\n').font.name = 'Courier New'
    code_para.add_run('      <a href="#contact" class="btn">Get Started</a>\n').font.name = 'Courier New'
    code_para.add_run('    </div>\n').font.name = 'Courier New'
    code_para.add_run('  </div>\n').font.name = 'Courier New'
    code_para.add_run('</section>').font.name = 'Courier New'
    
    doc.add_heading('CSS Responsive Design', level=2)
    css_para = doc.add_paragraph()
    css_para.add_run('/* Desktop */\n').font.name = 'Courier New'
    css_para.add_run('.services-grid { grid-template-columns: repeat(3, 1fr); }\n\n').font.name = 'Courier New'
    css_para.add_run('/* Tablet */\n').font.name = 'Courier New'
    css_para.add_run('@media (max-width: 768px) {\n').font.name = 'Courier New'
    css_para.add_run('  .services-grid { grid-template-columns: repeat(2, 1fr); }\n').font.name = 'Courier New'
    css_para.add_run('}\n\n').font.name = 'Courier New'
    css_para.add_run('/* Mobile */\n').font.name = 'Courier New'
    css_para.add_run('@media (max-width: 480px) {\n').font.name = 'Courier New'
    css_para.add_run('  .services-grid { grid-template-columns: 1fr; }\n').font.name = 'Courier New'
    css_para.add_run('}').font.name = 'Courier New'
    
    doc.add_heading('JavaScript - Hamburger Menu', level=2)
    js_para = doc.add_paragraph()
    js_para.add_run('const hamburger = document.querySelector(\'.hamburger\');\n').font.name = 'Courier New'
    js_para.add_run('hamburger.addEventListener(\'click\', () => {\n').font.name = 'Courier New'
    js_para.add_run('  hamburger.classList.toggle(\'active\');\n').font.name = 'Courier New'
    js_para.add_run('  mobileNav.classList.toggle(\'active\');\n').font.name = 'Courier New'
    js_para.add_run('});').font.name = 'Courier New'
    
    # Add file structure
    doc.add_page_break()
    doc.add_heading('Project File Structure', level=2)
    structure = doc.add_paragraph()
    structure.add_run('week8-html-version/\n').font.name = 'Courier New'
    structure.add_run('├── index.html\n').font.name = 'Courier New'
    structure.add_run('├── css/\n').font.name = 'Courier New'
    structure.add_run('│   └── style.css\n').font.name = 'Courier New'
    structure.add_run('├── js/\n').font.name = 'Courier New'
    structure.add_run('│   └── script.js\n').font.name = 'Courier New'
    structure.add_run('└── images/\n').font.name = 'Courier New'
    structure.add_run('    └── hero-image.png').font.name = 'Courier New'
    
    # Add conclusion
    doc.add_heading('Conclusion', level=2)
    doc.add_paragraph(
        'This Lab 8 assignment successfully demonstrates the creation of a professional, '
        'responsive business portfolio website using vanilla HTML, CSS, and JavaScript. '
        'The website showcases best practices in responsive design, accessibility, and '
        'user interaction without relying on any frameworks or libraries.'
    )
    
    # Save document
    doc.save('c:\\Users\\artip\\OneDrive\\Desktop\\businessportfolio\\Lab_8_HTML_CSS_JavaScript.docx')
    print('[OK] Lab 8 document created: Lab_8_HTML_CSS_JavaScript.docx')

def create_lab10_doc():
    """Create Lab 10 documentation with screenshot placeholders"""
    doc = Document()
    
    # Add title
    title = doc.add_heading('Lab 10: Full Stack with Backend & Database', 0)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    
    # Add date
    date_para = doc.add_paragraph(f'Date: {datetime.now().strftime("%B %d, %Y")}')
    date_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
    date_para.runs[0].font.size = Pt(11)
    
    # Add student info
    doc.add_heading('Student Information', level=2)
    doc.add_paragraph('Name: ___________________________________')
    doc.add_paragraph('Roll Number: ___________________________________')
    doc.add_paragraph('Email: artipikhan8@gmail.com')
    
    # Add objective
    doc.add_heading('Objective', level=2)
    doc.add_paragraph(
        'To create a complete full-stack web application with React frontend, Express.js backend, '
        'and file-based JSON data storage. The application demonstrates modern web development practices '
        'including component-based architecture, API integration, and persistent data management.'
    )
    
    # Add technologies used
    doc.add_heading('Technologies Used', level=2)
    technologies = doc.add_paragraph()
    technologies.add_run('Frontend:\n')
    technologies.add_run('• React 18.2 - Component-based UI library\n')
    technologies.add_run('• CSS3 - Responsive styling with Grid and Flexbox\n')
    technologies.add_run('• JavaScript ES6+ - Modern JavaScript features\n\n')
    technologies.add_run('Backend:\n')
    technologies.add_run('• Node.js - JavaScript runtime\n')
    technologies.add_run('• Express.js - Web application framework\n')
    technologies.add_run('• File System (fs) - JSON file storage\n')
    technologies.add_run('• CORS - Cross-origin resource sharing')
    
    # Add application architecture
    doc.add_heading('Application Architecture', level=2)
    architecture = doc.add_paragraph()
    architecture.add_run('Frontend (React Components):\n')
    architecture.add_run('• App.js - Main component managing state\n')
    architecture.add_run('• Header - Navigation component\n')
    architecture.add_run('• Hero - Landing section\n')
    architecture.add_run('• Services - Service offerings\n')
    architecture.add_run('• Portfolio - Project showcase\n')
    architecture.add_run('• Testimonials - Client reviews\n')
    architecture.add_run('• Contact - Form with backend integration\n')
    architecture.add_run('• Footer - Footer section\n\n')
    architecture.add_run('Backend (Express Server):\n')
    architecture.add_run('• GET /api/submissions - Retrieve all submissions\n')
    architecture.add_run('• POST /api/submissions - Create new submission\n')
    architecture.add_run('• DELETE /api/submissions/:id - Delete submission\n')
    architecture.add_run('• GET /api/health - Health check endpoint')
    
    # Add features
    doc.add_heading('Application Features', level=2)
    features = doc.add_paragraph()
    features.add_run('1. Responsive Design\n')
    features.add_run('   - Mobile, tablet, and desktop layouts\n\n')
    features.add_run('2. React Components\n')
    features.add_run('   - Reusable, modular components\n')
    features.add_run('   - State management with hooks\n\n')
    features.add_run('3. Backend Integration\n')
    features.add_run('   - RESTful API endpoints\n')
    features.add_run('   - Form submission handling\n\n')
    features.add_run('4. Data Persistence\n')
    features.add_run('   - JSON file-based storage\n')
    features.add_run('   - Automatic data serialization\n\n')
    features.add_run('5. User Interface\n')
    features.add_run('   - Contact form with validation\n')
    features.add_run('   - Submission list view\n')
    features.add_run('   - Delete submission functionality')
    
    # Add screenshot placeholders
    doc.add_page_break()
    doc.add_heading('Website Screenshots', level=1)
    
    screenshots = [
        ('Full Website - Desktop', 'Complete website view on desktop'),
        ('Header & Navigation', 'Navigation header with logo'),
        ('Hero Section', 'Landing section with hero image'),
        ('Services Grid', 'All 6 service cards displayed'),
        ('Portfolio Section', 'Portfolio items in grid layout'),
        ('Testimonials', 'Client testimonial cards'),
        ('Contact Form', 'Contact form section'),
        ('Form Validation', 'Form validation error message'),
        ('Successful Submission', 'Success message after form submission'),
        ('Submissions List', 'View of all form submissions'),
        ('Mobile Responsive', 'Website on mobile device'),
        ('Mobile Menu', 'Hamburger menu on mobile'),
    ]
    
    for i, (title, description) in enumerate(screenshots, 1):
        doc.add_heading(f'{i}. {title}', level=2)
        doc.add_paragraph(description)
        
        # Add placeholder for screenshot
        placeholder = doc.add_paragraph()
        placeholder.add_run('📸 Screenshot Placeholder').bold = True
        placeholder.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
        
        # Add space for image
        doc.add_paragraph('\n' * 3)
        
        doc.add_paragraph('_' * 80)
        doc.add_paragraph()
    
    # Add backend integration section
    doc.add_page_break()
    doc.add_heading('Backend Integration Details', level=1)
    
    doc.add_heading('API Endpoints', level=2)
    api_para = doc.add_paragraph()
    api_para.add_run('1. GET /api/submissions\n').font.name = 'Courier New'
    api_para.add_run('   Returns all form submissions\n\n').font.name = 'Courier New'
    api_para.add_run('2. POST /api/submissions\n').font.name = 'Courier New'
    api_para.add_run('   Creates a new submission\n').font.name = 'Courier New'
    api_para.add_run('   Requires: name, email, subject, message\n\n').font.name = 'Courier New'
    api_para.add_run('3. DELETE /api/submissions/:id\n').font.name = 'Courier New'
    api_para.add_run('   Deletes a submission by ID\n\n').font.name = 'Courier New'
    api_para.add_run('4. GET /api/health\n').font.name = 'Courier New'
    api_para.add_run('   Server health check').font.name = 'Courier New'
    
    doc.add_heading('Data Structure', level=2)
    data_para = doc.add_paragraph()
    data_para.add_run('Submission Object:\n').font.name = 'Courier New'
    data_para.add_run('{\n').font.name = 'Courier New'
    data_para.add_run('  "id": 1733376600000,\n').font.name = 'Courier New'
    data_para.add_run('  "name": "John Doe",\n').font.name = 'Courier New'
    data_para.add_run('  "email": "john@example.com",\n').font.name = 'Courier New'
    data_para.add_run('  "subject": "Inquiry",\n').font.name = 'Courier New'
    data_para.add_run('  "message": "Your message",\n').font.name = 'Courier New'
    data_para.add_run('  "timestamp": "2024-12-05T10:30:00Z"\n').font.name = 'Courier New'
    data_para.add_run('}').font.name = 'Courier New'
    
    doc.add_heading('Contact Form Integration', level=2)
    form_para = doc.add_paragraph()
    form_para.add_run('The contact form sends data to the backend via POST request:\n\n').font.name = 'Courier New'
    form_para.add_run('const response = await fetch(\'/api/submissions\', {\n').font.name = 'Courier New'
    form_para.add_run('  method: \'POST\',\n').font.name = 'Courier New'
    form_para.add_run('  headers: { \'Content-Type\': \'application/json\' },\n').font.name = 'Courier New'
    form_para.add_run('  body: JSON.stringify(formData)\n').font.name = 'Courier New'
    form_para.add_run('});').font.name = 'Courier New'
    
    # Add project structure
    doc.add_page_break()
    doc.add_heading('Project Structure', level=2)
    structure = doc.add_paragraph()
    structure.add_run('businessportfolio/\n').font.name = 'Courier New'
    structure.add_run('├── src/\n').font.name = 'Courier New'
    structure.add_run('│   ├── components/\n').font.name = 'Courier New'
    structure.add_run('│   │   ├── Header.js & Header.css\n').font.name = 'Courier New'
    structure.add_run('│   │   ├── Hero.js & Hero.css\n').font.name = 'Courier New'
    structure.add_run('│   │   ├── Services.js & Services.css\n').font.name = 'Courier New'
    structure.add_run('│   │   ├── Portfolio.js & Portfolio.css\n').font.name = 'Courier New'
    structure.add_run('│   │   ├── Testimonials.js & Testimonials.css\n').font.name = 'Courier New'
    structure.add_run('│   │   ├── Contact.js & Contact.css\n').font.name = 'Courier New'
    structure.add_run('│   │   └── Footer.js & Footer.css\n').font.name = 'Courier New'
    structure.add_run('│   └── App.js\n').font.name = 'Courier New'
    structure.add_run('├── public/\n').font.name = 'Courier New'
    structure.add_run('│   └── images/\n').font.name = 'Courier New'
    structure.add_run('├── backend/\n').font.name = 'Courier New'
    structure.add_run('│   ├── server.js\n').font.name = 'Courier New'
    structure.add_run('│   └── data/\n').font.name = 'Courier New'
    structure.add_run('│       └── submissions.json\n').font.name = 'Courier New'
    structure.add_run('└── package.json').font.name = 'Courier New'
    
    # Add how to run section
    doc.add_heading('How to Run the Application', level=2)
    run_para = doc.add_paragraph()
    run_para.add_run('1. Install Dependencies:\n').font.name = 'Courier New'
    run_para.add_run('   npm install\n\n').font.name = 'Courier New'
    run_para.add_run('2. Start Both Frontend and Backend:\n').font.name = 'Courier New'
    run_para.add_run('   npm run dev\n\n').font.name = 'Courier New'
    run_para.add_run('3. Access the Application:\n').font.name = 'Courier New'
    run_para.add_run('   Frontend: http://localhost:3000\n').font.name = 'Courier New'
    run_para.add_run('   Backend: http://localhost:5000\n').font.name = 'Courier New'
    run_para.add_run('   API: http://localhost:5000/api/submissions').font.name = 'Courier New'
    
    # Add conclusion
    doc.add_heading('Conclusion', level=2)
    doc.add_paragraph(
        'This Lab 10 assignment demonstrates a complete full-stack web development solution. '
        'The application combines a modern React frontend with a functional Express backend, '
        'showcasing professional development practices including component architecture, '
        'API design, and data persistence. The file-based JSON storage approach provides '
        'a simple yet effective alternative to traditional databases.'
    )
    
    # Save document
    doc.save('c:\\Users\\artip\\OneDrive\\Desktop\\businessportfolio\\Lab_10_Full_Stack_Backend_Database.docx')
    print('[OK] Lab 10 document created: Lab_10_Full_Stack_Backend_Database.docx')

if __name__ == '__main__':
    create_lab8_doc()
    create_lab10_doc()
    print('\n[DONE] Both documentation files created successfully!')
