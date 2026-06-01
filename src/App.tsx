import React from 'react'

export default function App() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    enquiry: 'other',
    message: ''
  })

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSendMessage = () => {
    const { name, email, message } = formData
    
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert('Please fill in all fields')
      return
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email')
      return
    }

    // Create mailto link with subject and body
    const subject = `New ${formData.enquiry} inquiry from ${name}`
    const body = `Name: ${name}\nEmail: ${email}\nEnquiry Type: ${formData.enquiry}\n\nMessage:\n${message}`
    
    const mailtoLink = `mailto:ketanp2605@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    
    // Open default email client
    window.location.href = mailtoLink

    // Reset form
    setFormData({ name: '', email: '', enquiry: 'other', message: '' })
  }

  return (
    <div style={{ backgroundColor: '#000000', color: '#ffffff', fontFamily: 'Inter, sans-serif', minHeight: '100vh' }}>
      {/* Navigation */}
      <nav style={{ 
        position: 'fixed', 
        top: 0, 
        width: '100%', 
        backgroundColor: '#000000', 
        borderBottom: '1px solid #333', 
        zIndex: 50,
        padding: '20px 0'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '24px', paddingRight: '24px', display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: '12px' }}>
          {/* Logo */}
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#CDDC39', marginRight: '12px' }}>KC</div>

          {/* Nav Links */}
          <div style={{ display: 'flex', gap: '24px', listStyle: 'none', alignItems: 'center' }}>
            {['Home', 'About', 'Education', 'Skills', 'Projects', 'Achievements', 'Certificates', 'Experience', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#999',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'color 0.3s'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#CDDC39')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#999')}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" style={{ paddingTop: '120px', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundColor: '#000000', position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 10, textAlign: 'center' }}>
          {/* Left Content */}
          <div>
            <p style={{ color: '#CDDC39', fontWeight: 'bold', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '32px' }}>
              Information Technology
            </p>
            <h1 style={{ fontSize: '120px', fontWeight: '900', lineHeight: '1', color: '#ffffff', marginBottom: '0' }}>
              Ketan
            </h1>
            <h1 style={{ fontSize: '120px', fontWeight: '900', lineHeight: '1', color: '#CDDC39' }}>
              Chavan
            </h1>
            <p style={{ fontSize: '24px', color: '#ccc', marginTop: '32px', marginBottom: '48px', maxWidth: '100%', lineHeight: '1.6', fontWeight: '500' }}>
              Blending Technologies, Code, Creativity & Tech Businesses into Real-World Impact
            </p>
            
            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', justifyContent: 'center' }}>
              <button
                onClick={() => scrollToSection('about')}
                style={{
                  backgroundColor: '#CDDC39',
                  color: '#000',
                  padding: '12px 32px',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '16px',
                  transition: 'background-color 0.3s'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#b8c90e')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#CDDC39')}
              >
                About Me
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                style={{
                  backgroundColor: 'transparent',
                  color: '#CDDC39',
                  padding: '12px 32px',
                  border: '2px solid #CDDC39',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '16px',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#CDDC39'
                  e.currentTarget.style.color = '#000'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                  e.currentTarget.style.color = '#CDDC39'
                }}
              >
                View Projects
              </button>
            </div>

            {/* Social Media Buttons */}
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
              <a href="https://www.linkedin.com/in/ketan-chavan260905/" target="_blank" rel="noopener noreferrer" style={{
                backgroundColor: '#0a66c2',
                color: '#fff',
                padding: '12px 32px',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '16px',
                textDecoration: 'none',
                transition: 'background-color 0.3s',
                display: 'inline-block'
              }} onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#084fa0')} onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#0a66c2')}>
                LinkedIn
              </a>
              <a href="https://github.com/Ketan2605chavan" target="_blank" rel="noopener noreferrer" style={{
                backgroundColor: '#333',
                color: '#fff',
                padding: '12px 32px',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '16px',
                textDecoration: 'none',
                transition: 'background-color 0.3s',
                display: 'inline-block'
              }} onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1a1a1a')} onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#333')}>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="about" style={{ paddingTop: '80px', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundColor: '#000000' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '48px', fontWeight: '900', marginBottom: '64px', textAlign: 'center' }}>
            About <span style={{ color: '#CDDC39' }}>Me</span>
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '64px', alignItems: 'flex-start' }}>
            {/* Left - Photo Frame */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
              <div style={{
                width: '280px',
                height: '380px',
                borderRadius: '20px',
                border: '3px solid #CDDC39',
                overflow: 'hidden',
                backgroundColor: '#111',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#666',
                fontSize: '14px',
                textAlign: 'center',
                padding: '0'
              }}>
                <img 
                  src="/profile-photo.jpg" 
                  alt="Ketan Chavan" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center'
                  }}
                />
              </div>
            </div>
            
            {/* Right - Content */}
            <div style={{ lineHeight: '1.8', color: '#ccc', fontSize: '16px' }}>
              <p style={{ marginBottom: '24px' }}>
                An aspiring <span style={{ color: '#CDDC39', fontWeight: 'bold' }}>Information Technology student at SAKEC</span>, driven by a passion for building solutions that sit at the intersection of intelligent systems and seamless user experiences.
              </p>
              
              <p style={{ marginBottom: '24px' }}>
                My core focus is channeling creativity through logic — diving deep into <span style={{ color: '#CDDC39', fontWeight: 'bold' }}>AI, ML, Data Science, and DSA</span> to engineer applications that don't just function, but think, adapt, and evolve. I also have a deep love for <span style={{ color: '#CDDC39', fontWeight: 'bold' }}>web development</span>, crafting websites that are not just visually compelling but thoughtfully designed from the ground up.
              </p>
              
              <p style={{ marginBottom: '32px' }}>
                Beyond the technical, I am continuously shaping myself as a <span style={{ color: '#CDDC39', fontWeight: 'bold' }}>leader, a communicator, and a collaborator</span> — because in IT, the most powerful systems are built by people who connect ideas just as well as they connect machines.
              </p>
              
              {/* Quote */}
              <div style={{ 
                borderLeft: '4px solid #CDDC39', 
                paddingLeft: '20px', 
                marginBottom: '32px',
                fontStyle: 'italic',
                color: '#CDDC39'
              }}>
                "For me, IT isn't just about writing code or managing systems — it's about architecting experiences, one website, one algorithm, and one idea at a time."
              </div>
              
              {/* Download Resume Button */}
              <a href="/Ketan-Resume.pdf" download="Ketan-Resume.pdf" style={{
                backgroundColor: '#CDDC39',
                color: '#000',
                padding: '14px 40px',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '16px',
                textDecoration: 'none',
                display: 'inline-block',
                transition: 'background-color 0.3s',
                border: 'none'
              }} onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#b8c90e')} onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#CDDC39')}>
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" style={{ paddingTop: '80px', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundColor: '#000000' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '48px', fontWeight: '900', marginBottom: '64px', textAlign: 'center' }}>
            Educational <span style={{ color: '#CDDC39' }}>Timeline</span>
          </h2>
          
          <div style={{ position: 'relative', paddingLeft: '60px' }}>
            {/* Timeline Line */}
            <div style={{
              position: 'absolute',
              left: '20px',
              top: '0',
              bottom: '0',
              width: '2px',
              backgroundColor: '#CDDC39'
            }} />

            {/* Education Item 1 */}
            <div style={{ marginBottom: '48px', cursor: 'pointer', transition: 'all 0.3s' }} 
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(10px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
              }}>
              <div style={{
                position: 'absolute',
                left: '-28px',
                top: '0',
                width: '36px',
                height: '36px',
                backgroundColor: '#CDDC39',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 'bold',
                color: '#000'
              }}>
                1
              </div>
              <div style={{
                backgroundColor: '#111',
                border: '2px solid #333',
                borderRadius: '12px',
                padding: '28px',
                transition: 'all 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#CDDC39';
                e.currentTarget.style.backgroundColor = '#0a0a0a';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#333';
                e.currentTarget.style.backgroundColor = '#111';
              }}>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#CDDC39', marginBottom: '8px' }}>
                  Sri Vani Vidhyashala High School
                </h3>
                <p style={{ color: '#999', marginBottom: '8px', fontSize: '16px' }}>
                  10th Standard — 88.60%
                </p>
                <p style={{ color: '#ccc', fontSize: '14px' }}>
                  Foundation for technical excellence
                </p>
              </div>
            </div>

            {/* Education Item 2 */}
            <div style={{ marginBottom: '48px', cursor: 'pointer', transition: 'all 0.3s' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(10px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
              }}>
              <div style={{
                position: 'absolute',
                left: '-28px',
                top: '0',
                width: '36px',
                height: '36px',
                backgroundColor: '#CDDC39',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 'bold',
                color: '#000'
              }}>
                2
              </div>
              <div style={{
                backgroundColor: '#111',
                border: '2px solid #CDDC39',
                borderRadius: '12px',
                padding: '28px',
                transition: 'all 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#CDDC39';
                e.currentTarget.style.backgroundColor = '#0a0a0a';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#CDDC39';
                e.currentTarget.style.backgroundColor = '#111';
              }}>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#CDDC39', marginBottom: '8px' }}>
                  K.M Agrawal Junior College
                </h3>
                <p style={{ color: '#999', marginBottom: '8px', fontSize: '16px' }}>
                  12th Standard — 70%
                </p>
                <p style={{ color: '#ccc', fontSize: '14px' }}>
                  Specialized in Science & Mathematics
                </p>
              </div>
            </div>

            {/* Education Item 3 */}
            <div style={{ cursor: 'pointer', transition: 'all 0.3s' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(10px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
              }}>
              <div style={{
                position: 'absolute',
                left: '-28px',
                top: '0',
                width: '36px',
                height: '36px',
                backgroundColor: '#CDDC39',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 'bold',
                color: '#000'
              }}>
                3
              </div>
              <div style={{
                backgroundColor: '#111',
                border: '2px solid #333',
                borderRadius: '12px',
                padding: '28px',
                transition: 'all 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#CDDC39';
                e.currentTarget.style.backgroundColor = '#0a0a0a';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#333';
                e.currentTarget.style.backgroundColor = '#111';
              }}>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#CDDC39', marginBottom: '8px' }}>
                  Shah & Anchor Kutchhi Engineering College (SAKEC)
                </h3>
                <p style={{ color: '#999', marginBottom: '8px', fontSize: '16px' }}>
                  B.Tech Electronics & Computer Science — Currently in 2nd Year
                </p>
                <p style={{ color: '#CDDC39', marginBottom: '8px', fontWeight: 'bold', fontSize: '16px' }}>
                  Overall CGPA: 8.4
                </p>
                <p style={{ color: '#ccc', fontSize: '14px' }}>
                  Excellence in Technologies, Programming, and AI
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" style={{ paddingTop: '80px', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundColor: '#000000' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '48px', fontWeight: '900', marginBottom: '16px', textAlign: 'center' }}>
            My <span style={{ color: '#CDDC39' }}>Skills</span>
          </h2>
          <p style={{ fontSize: '18px', color: '#999', textAlign: 'center', marginBottom: '64px' }}>
            A fusion of technologies that shape my creations.
          </p>
          
          {/* Skills Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
            {/* HTML5 */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              HTML5
            </div>

            {/* CSS3 */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              CSS3
            </div>

            {/* JavaScript */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              JavaScript
            </div>

            {/* TypeScript */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              TypeScript
            </div>

            {/* React */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              React
            </div>

            {/* Next.js */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              Next.js
            </div>

            {/* Python */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              Python
            </div>

            {/* Java */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              Java
            </div>

            {/* MySQL */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              MySQL
            </div>

            {/* C/C++ */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              C/C++
            </div>

            {/* ML/AI */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              ML/AI
            </div>

            {/* DSA */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              DSA
            </div>

            {/* DevOps */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '32px',
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              DevOps
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={{ paddingTop: '80px', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundColor: '#000000' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '48px', fontWeight: '900', marginBottom: '64px', textAlign: 'center' }}>
            My <span style={{ color: '#CDDC39' }}>Projects</span>
          </h2>
          
          {/* Projects Grid - Ready for projects */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px' }}>
            {/* Project 1 - Memorii */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '24px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              flexDirection: 'column'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#fff', margin: 0, flex: 1 }}>
                  Memorii
                </h3>
                <span style={{ backgroundColor: '#CDDC39', color: '#000', padding: '4px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                  MAJOR
                </span>
              </div>
              
              <p style={{ color: '#aaa', fontSize: '16px', marginBottom: '12px', flex: 1, lineHeight: '1.5' }}>
                Memorii AI is an AI-powered web application that helps Alzheimer's patients remember and stay independent, while giving their caregivers a smart dashboard to manage care — all in their native language
              </p>
              
              <div style={{ marginBottom: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  React
                </span>
                <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Tailwind CSS
                </span>
                <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Python
                </span>
                <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  SDK
                </span>
                <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Vercel
                </span>
              </div>
              
              <a href="https://github.com/Ketan2605chavan/memorii-ai" target="_blank" rel="noopener noreferrer" style={{
                backgroundColor: '#CDDC39',
                color: '#000',
                padding: '8px 16px',
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '13px',
                textDecoration: 'none',
                textAlign: 'center',
                border: 'none',
                transition: 'background-color 0.3s'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#b8c90e')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#CDDC39')}>
                Repository
              </a>
            </div>

            {/* Project 2 - OTT Website */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '24px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              flexDirection: 'column'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#fff', margin: 0, flex: 1 }}>
                  OTT Website
                </h3>
                <span style={{ backgroundColor: '#CDDC39', color: '#000', padding: '4px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                  MAJOR
                </span>
              </div>
              
              <p style={{ color: '#aaa', fontSize: '16px', marginBottom: '12px', flex: 1, lineHeight: '1.5' }}>
                Developed a full-stack OTT streaming platform using the MERN stack, enabling users to browse, stream, and manage multimedia content with a seamless and dynamic interface.
              </p>
              
              <div style={{ marginBottom: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  React.js
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  MongoDB
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Node.js
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Express.js
                </span>
              </div>
              
              <a href="https://github.com/Ketan2605chavan/ott-website" target="_blank" rel="noopener noreferrer" style={{
                backgroundColor: '#CDDC39',
                color: '#000',
                padding: '8px 16px',
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '15px',
                textDecoration: 'none',
                textAlign: 'center',
                border: 'none',
                transition: 'background-color 0.3s'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#b8c90e')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#CDDC39')}>
                Repository
              </a>
            </div>

            {/* Project 3 - DiFi CoPilot */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '24px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              flexDirection: 'column'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#fff', margin: 0, flex: 1 }}>
                  DiFi CoPilot
                </h3>
                <span style={{ backgroundColor: '#CDDC39', color: '#000', padding: '4px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                  MAJOR
                </span>
              </div>
              
              <p style={{ color: '#aaa', fontSize: '16px', marginBottom: '12px', flex: 1, lineHeight: '1.5' }}>
                Hackathon project built at Monad Blitz Mumbai. An AI-powered DeFi assistant that helps users navigate decentralized finance protocols, analyze on-chain data, and make informed decisions.
              </p>
              
              <div style={{ marginBottom: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Next.js
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Solidity
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Monad
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  AI/ML
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Web3
                </span>
              </div>
              
              <a href="https://github.com/Ketan2605chavan/monad-blitz-mumbai" target="_blank" rel="noopener noreferrer" style={{
                backgroundColor: '#CDDC39',
                color: '#000',
                padding: '8px 16px',
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '15px',
                textDecoration: 'none',
                textAlign: 'center',
                border: 'none',
                transition: 'background-color 0.3s'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#b8c90e')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#CDDC39')}>
                Repository
              </a>
            </div>

            {/* Project 4 - Social Media Website */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '24px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              flexDirection: 'column'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#fff', margin: 0, flex: 1 }}>
                  Social Media Website
                </h3>
                <span style={{ backgroundColor: '#CDDC39', color: '#000', padding: '4px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                  MAJOR
                </span>
              </div>
              
              <p style={{ color: '#aaa', fontSize: '16px', marginBottom: '12px', flex: 1, lineHeight: '1.5' }}>
                Developed a full-stack social media platform using the MERN stack, enabling users to browse, stream, and manage multimedia content.
              </p>
              
              <div style={{ marginBottom: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  React.js
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  MongoDB
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Node.js
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Express.js
                </span>
              </div>
              
              <a href="https://github.com/Ketan2605chavan/social-media" target="_blank" rel="noopener noreferrer" style={{
                backgroundColor: '#CDDC39',
                color: '#000',
                padding: '8px 16px',
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '15px',
                textDecoration: 'none',
                textAlign: 'center',
                border: 'none',
                transition: 'background-color 0.3s'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#b8c90e')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#CDDC39')}>
                Repository
              </a>
            </div>

            {/* Project 5 - MonConnect */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '24px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              flexDirection: 'column'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#fff', margin: 0, flex: 1 }}>
                  MonConnect
                </h3>
                <span style={{ backgroundColor: '#CDDC39', color: '#000', padding: '4px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                  MAJOR
                </span>
              </div>
              
              <p style={{ color: '#aaa', fontSize: '16px', marginBottom: '12px', flex: 1, lineHeight: '1.5' }}>
                DApp on Monad testnet connecting event organizers with service providers. Features on-chain escrow payments and NFT-based identity verification for trustless contracting.
              </p>
              
              <div style={{ marginBottom: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Next.js
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Solidity
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Monad Testnet
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Web3
                </span>
              </div>
              
              <a href="https://github.com/mehetab-01/monconnect" target="_blank" rel="noopener noreferrer" style={{
                backgroundColor: '#CDDC39',
                color: '#000',
                padding: '8px 16px',
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '15px',
                textDecoration: 'none',
                textAlign: 'center',
                border: 'none',
                transition: 'background-color 0.3s'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#b8c90e')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#CDDC39')}>
                Repository
              </a>
            </div>

            {/* Project 6 - Shopping Website */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '24px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              flexDirection: 'column'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#fff', margin: 0, flex: 1 }}>
                  Shopping Website
                </h3>
                <span style={{ backgroundColor: '#CDDC39', color: '#000', padding: '4px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                  MINOR
                </span>
              </div>
              
              <p style={{ color: '#aaa', fontSize: '16px', marginBottom: '12px', flex: 1, lineHeight: '1.5' }}>
                Dynamic e-commerce web application featuring product catalog, shopping cart, and secure checkout. Built with PHP backend and MySQL database, hosted on WAMP server.
              </p>
              
              <div style={{ marginBottom: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  PHP
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  MySQL
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  WAMP
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  HTML/CSS
                </span>
              </div>
            </div>

            {/* Project 7 - Library Management System */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              padding: '24px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              flexDirection: 'column'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#fff', margin: 0, flex: 1 }}>
                  Library Management System
                </h3>
                <span style={{ backgroundColor: '#CDDC39', color: '#000', padding: '4px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                  MINOR
                </span>
              </div>
              
              <p style={{ color: '#aaa', fontSize: '16px', marginBottom: '12px', flex: 1, lineHeight: '1.5' }}>
                System to automate library operations with book inventory management. Manages book details including title, author, count, and cost using a MySQL relational database with efficient querying and data organization.
              </p>
              
              <div style={{ marginBottom: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Java
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  MySQL
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  SQL
                </span>
                <span style={{ color: '#CDDC39', fontSize: '13px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '3px 6px', borderRadius: '3px' }}>
                  Database Design
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" style={{ backgroundColor: '#000', paddingTop: '96px', paddingBottom: '96px', paddingLeft: '24px', paddingRight: '24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '56px', fontWeight: '900', marginBottom: '24px', textAlign: 'center', color: '#CDDC39' }}>
            Achievements
          </h2>
          
          <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '32px', textAlign: 'center', color: '#CDDC39' }}>
            Hackathon Wins & Competitive Highlights
          </h3>
          
          <p style={{ fontSize: '18px', color: '#ccc', textAlign: 'center', marginBottom: '48px', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
            A few milestones that represent my ability to build real solutions under pressure.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', maxWidth: '100%' }}>
            {/* Certificate Card - CODE-A-THON 2026 */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              flexDirection: 'column',
              height: '100%'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              {/* Certificate Image - Large */}
              <div style={{
                width: '100%',
                height: '280px',
                overflow: 'hidden',
                backgroundColor: '#000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img 
                  src="/code-a-thon-2026.jpg" 
                  alt="CODE-A-THON 2026 Certificate" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    padding: '8px'
                  }}
                />
              </div>

              {/* Content */}
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#fff', margin: 0, flex: 1 }}>
                      CODE-A-THON 2026
                    </h3>
                    <span style={{ backgroundColor: '#CDDC39', color: '#000', padding: '3px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold', whiteSpace: 'nowrap', marginLeft: '6px' }}>
                      FINALIST
                    </span>
                  </div>
                  
                  <p style={{ color: '#999', marginBottom: '8px', fontSize: '13px', fontWeight: '600' }}>
                    Vidyalankar Institute of Technology
                  </p>
                  
                  <p style={{ color: '#aaa', fontSize: '14px', marginBottom: '10px', lineHeight: '1.4' }}>
                    Built Memorii AI — an intelligent patient-companion app for memory-related challenges with AI agents using Google ADK.
                  </p>
                  
                  <div style={{ marginBottom: '12px', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '2px 5px', borderRadius: '3px' }}>
                      React.js
                    </span>
                    <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '2px 5px', borderRadius: '3px' }}>
                      Node.js
                    </span>
                    <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '2px 5px', borderRadius: '3px' }}>
                      Google ADK
                    </span>
                    <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '2px 5px', borderRadius: '3px' }}>
                      AI/ML
                    </span>
                  </div>
                </div>
                
                <a href="https://www.linkedin.com/posts/ketan-chavan260905_hackathon-codeatthon2026-algorhythm26-activity-7434115244534210560-dm_k?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFFBRY4BPRX9hzGhkIkodV-8qS7nizADNNk" target="_blank" rel="noopener noreferrer" style={{
                  backgroundColor: '#CDDC39',
                  color: '#000',
                  padding: '10px 12px',
                  borderRadius: '6px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '14px',
                  textDecoration: 'none',
                  textAlign: 'center',
                  border: 'none',
                  transition: 'background-color 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#b8c90e')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#CDDC39')}>
                  🔗 View LinkedIn Post
                </a>
              </div>
            </div>

            {/* Certificate Card - Best Performer at Elevate Labs */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              flexDirection: 'column',
              height: '100%'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              {/* Certificate Image - Large */}
              <div style={{
                width: '100%',
                height: '280px',
                overflow: 'hidden',
                backgroundColor: '#000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img 
                  src="/Best Performer.jpg" 
                  alt="Best Performer at Elevate Labs Certificate" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    padding: '8px'
                  }}
                />
              </div>

              {/* Content */}
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#fff', margin: 0, flex: 1 }}>
                      Best Performer
                    </h3>
                    <span style={{ backgroundColor: '#CDDC39', color: '#000', padding: '3px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold', whiteSpace: 'nowrap', marginLeft: '6px' }}>
                      INTERNSHIP
                    </span>
                  </div>
                  
                  <p style={{ color: '#999', marginBottom: '8px', fontSize: '13px', fontWeight: '600' }}>
                    Elevate Labs (Skill India & MSME)
                  </p>
                  
                  <p style={{ color: '#aaa', fontSize: '14px', marginBottom: '10px', lineHeight: '1.4' }}>
                    Completed an intensive Web Development Internship with hands-on experience in building full-stack applications, data visualization, and dashboard development under the Skill India & MSME, Govt. of India initiative.
                  </p>
                  
                  <div style={{ marginBottom: '12px', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '2px 5px', borderRadius: '3px' }}>
                      Web Development
                    </span>
                    <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '2px 5px', borderRadius: '3px' }}>
                      Full Stack
                    </span>
                    <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '2px 5px', borderRadius: '3px' }}>
                      React
                    </span>
                    <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '2px 5px', borderRadius: '3px' }}>
                      Dashboard
                    </span>
                  </div>
                </div>
                
                <a href="https://www.linkedin.com/posts/ketan-chavan260905_webdevelopment-internship-smartresumebuilder-activity-7357666593587265536-tj-F?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFFBRY4BPRX9hzGhkIkodV-8qS7nizADNNk" target="_blank" rel="noopener noreferrer" style={{
                  backgroundColor: '#CDDC39',
                  color: '#000',
                  padding: '10px 12px',
                  borderRadius: '6px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '14px',
                  textDecoration: 'none',
                  textAlign: 'center',
                  border: 'none',
                  transition: 'background-color 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#b8c90e')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#CDDC39')}>
                  🔗 View LinkedIn Post
                </a>
              </div>
            </div>

            {/* Certificate Card - Build and Grow AI Hackathon 2.0 */}
            <div style={{
              backgroundColor: '#111',
              border: '2px solid #333',
              borderRadius: '12px',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              flexDirection: 'column',
              height: '100%'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#CDDC39';
              e.currentTarget.style.backgroundColor = '#0a0a0a';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(205, 220, 57, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.backgroundColor = '#111';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              {/* Certificate Image - Large */}
              <div style={{
                width: '100%',
                height: '280px',
                overflow: 'hidden',
                backgroundColor: '#000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img 
                  src="/Build and Grow AI Hackathon.jpg" 
                  alt="Build and Grow AI Hackathon 2.0 Certificate" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    padding: '8px'
                  }}
                />
              </div>

              {/* Content */}
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#fff', margin: 0, flex: 1 }}>
                      Build and Grow AI Hackathon 2.0
                    </h3>
                    <span style={{ backgroundColor: '#CDDC39', color: '#000', padding: '3px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold', whiteSpace: 'nowrap', marginLeft: '6px' }}>
                      FINALIST
                    </span>
                  </div>
                  
                  <p style={{ color: '#999', marginBottom: '8px', fontSize: '13px', fontWeight: '600' }}>
                    GDG Cloud & AI Community
                  </p>
                  
                  <p style={{ color: '#CDDC39', marginBottom: '8px', fontSize: '12px', fontWeight: '600' }}>
                    Team: Mavreics
                  </p>
                  
                  <p style={{ color: '#aaa', fontSize: '14px', marginBottom: '10px', lineHeight: '1.4' }}>
                    Built Memorii AI — an AI-powered app designed to assist Alzheimer's patients and their caregivers, helping bridge the gap between memory loss and daily life management.
                  </p>
                  
                  <div style={{ marginBottom: '12px', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '2px 5px', borderRadius: '3px' }}>
                      AI
                    </span>
                    <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '2px 5px', borderRadius: '3px' }}>
                      Machine Learning
                    </span>
                    <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '2px 5px', borderRadius: '3px' }}>
                      React.js
                    </span>
                    <span style={{ color: '#CDDC39', fontSize: '11px', backgroundColor: 'rgba(205, 220, 57, 0.1)', padding: '2px 5px', borderRadius: '3px' }}>
                      Healthcare
                    </span>
                  </div>
                </div>
                
                <a href="https://www.linkedin.com/posts/ketan-chavan260905_ai-hackathon-gdgcloud-activity-7432339380456976384-PMzg?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFFBRY4BPRX9hzGhkIkodV-8qS7nizADNNk" target="_blank" rel="noopener noreferrer" style={{
                  backgroundColor: '#CDDC39',
                  color: '#000',
                  padding: '10px 12px',
                  borderRadius: '6px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '14px',
                  textDecoration: 'none',
                  textAlign: 'center',
                  border: 'none',
                  transition: 'background-color 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#b8c90e')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#CDDC39')}>
                  🔗 View LinkedIn Post
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" style={{ backgroundColor: '#000', paddingTop: '96px', paddingBottom: '96px', paddingLeft: '24px', paddingRight: '24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '56px', fontWeight: '900', marginBottom: '24px', textAlign: 'center', color: '#CDDC39' }}>
            Certificates
          </h2>
          
          <p style={{ fontSize: '20px', color: '#999', textAlign: 'center', marginBottom: '64px' }}>
            Tiny proofs, big hustle
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', maxWidth: '100%' }}>
            {[
              {
                title: 'Frontend Certificate',
                link: 'https://drive.google.com/file/d/1NUwi2Wt3C7mf2piwCz13_3WkcJ7mo3NW/preview'
              },
              {
                title: 'CISCO Networking Academy Certificate',
                link: 'https://drive.google.com/file/d/1EbHFhFmCusfMurU8bA4CvlzJSPZH6B-W/preview'
              },
              {
                title: 'Infosys Course Completion Certificate',
                link: 'https://drive.google.com/file/d/1g3bzFQOvrqhRxr-ISst-yg7KqcZfwtCT/preview'
              },
              {
                title: 'AWS Course Completion Certificate',
                link: 'https://drive.google.com/file/d/1wHhjHFwAL3UIQvh19BUKKb90t47gX5ds/preview'
              },
              {
                title: 'CISCO (Programming Essentials In C) Certificate',
                link: 'https://drive.google.com/file/d/1fA1loBNpU4C47FV9Iw-ly9Y_Pch346yL/preview'
              },
              {
                title: 'Python Course Completion Certificate',
                link: 'https://drive.google.com/file/d/1du3gQx3s-GZBz1SN7r8DyhGjYB8S66oR/preview'
              }
            ].map((cert, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: '#111',
                  border: '1px solid #333',
                  borderRadius: '12px',
                  padding: '24px',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  minHeight: '200px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#CDDC39'
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(205, 220, 57, 0.3)'
                  e.currentTarget.style.backgroundColor = '#1a1a1a'
                  const titleElement = e.currentTarget.querySelector('h3')
                  if (titleElement) {
                    titleElement.style.color = '#CDDC39'
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#333'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.backgroundColor = '#111'
                  const titleElement = e.currentTarget.querySelector('h3')
                  if (titleElement) {
                    titleElement.style.color = '#ffffff'
                  }
                }}
              >
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: '#ffffff', transition: 'color 0.3s ease' }}>
                  {cert.title}
                </h3>
                
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-block',
                    color: '#CDDC39',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    marginTop: '16px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(4px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  View Certificate →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" style={{ backgroundColor: '#000', paddingTop: '96px', paddingBottom: '96px', paddingLeft: '24px', paddingRight: '24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ 
            fontSize: '56px', 
            fontWeight: '900', 
            marginBottom: '24px', 
            textAlign: 'center', 
            color: '#ffffff',
            transition: 'color 0.3s ease',
            cursor: 'default'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#CDDC39'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#ffffff'
          }}
          >
            Experience
          </h2>
          
          <p style={{ fontSize: '20px', color: '#999', textAlign: 'center', marginBottom: '64px' }}>
            Building real-world solutions with passion
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', maxWidth: '100%' }}>
            {[
              {
                title: 'Web Development Intern',
                company: 'Elevate Labs',
                period: 'May 2025 – June 2025',
                content: 'Collaborated with the development team to design and enhance responsive web interfaces using HTML, CSS, JavaScript, and React.js. Assisted in integrating front-end and back-end modules, improving overall functionality and page performance.'
              },
              {
                title: 'Internship Developer',
                company: 'McConns Solutions',
                period: 'July 2025 – September 2025',
                content: 'Contributed to the development and deployment of Vera Consultancy, a live client website built using ASP.NET framework, ensuring scalability and reliability in production. Worked on front-end and back-end modules, integrating user interfaces with databases for seamless data flow and enhanced site functionality.'
              },
              {
                title: 'Currently Open',
                content: 'Currently open to internships and collaboration opportunities. Interested in roles that blend hardware + software, AI/ML, and embedded systems.',
                description: 'Whether you\'re looking for a passionate developer, AI enthusiast, or creative problem-solver, I\'m ready to contribute and grow with your team.',
                isButton: true
              }
            ].map((exp, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: '#111',
                  border: '1px solid #333',
                  borderRadius: '12px',
                  padding: '24px',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  minHeight: '280px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#CDDC39'
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(205, 220, 57, 0.3)'
                  e.currentTarget.style.backgroundColor = '#1a1a1a'
                  const titleElement = e.currentTarget.querySelector('h3')
                  if (titleElement) {
                    titleElement.style.color = '#CDDC39'
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#333'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.backgroundColor = '#111'
                  const titleElement = e.currentTarget.querySelector('h3')
                  if (titleElement) {
                    titleElement.style.color = '#ffffff'
                  }
                }}
              >
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px', color: '#ffffff', transition: 'color 0.3s ease' }}>
                    {exp.title}
                  </h3>
                  
                  {exp.company && (
                    <>
                      <p style={{ fontSize: '14px', color: '#CDDC39', fontWeight: '600', marginBottom: '4px' }}>
                        {exp.company}
                      </p>
                      <p style={{ fontSize: '12px', color: '#999', marginBottom: '12px' }}>
                        {exp.period}
                      </p>
                    </>
                  )}
                  
                  <p style={{ fontSize: '14px', color: '#aaa', lineHeight: '1.6', marginBottom: '12px' }}>
                    {exp.content}
                  </p>
                </div>

                {exp.isButton && (
                  <button
                    onClick={() => scrollToSection('contact')}
                    style={{
                      display: 'inline-block',
                      backgroundColor: '#CDDC39',
                      color: '#000',
                      textDecoration: 'none',
                      fontSize: '14px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      marginTop: '16px',
                      padding: '12px 24px',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)'
                      e.currentTarget.style.boxShadow = '0 0 15px rgba(205, 220, 57, 0.5)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    Let's Talk Opportunities
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ backgroundColor: '#000', paddingTop: '96px', paddingBottom: '96px', paddingLeft: '24px', paddingRight: '24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ 
            fontSize: '56px', 
            fontWeight: '900', 
            marginBottom: '24px', 
            textAlign: 'center',
            color: '#ffffff',
            transition: 'color 0.3s ease'
          }}>
            Get in <span style={{ color: '#CDDC39' }}>Touch</span>
          </h2>
          
          <p style={{ fontSize: '20px', color: '#999', marginBottom: '64px', textAlign: 'center' }}>
            Let's collaborate and build something amazing together
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '48px', maxWidth: '100%' }}>
            {/* Left Side - Contact Form in Card */}
            <div style={{ 
              backgroundColor: '#111',
              border: '1px solid #333',
              borderRadius: '12px',
              padding: '32px 24px',
              display: 'flex', 
              flexDirection: 'column', 
              gap: '20px'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff' }}>Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    backgroundColor: '#0a0a0a',
                    border: '1px solid #333',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    color: '#666',
                    fontSize: '14px',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#CDDC39'
                    e.currentTarget.style.boxShadow = '0 0 10px rgba(205, 220, 57, 0.2)'
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#333'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff' }}>Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    backgroundColor: '#0a0a0a',
                    border: '1px solid #333',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    color: '#666',
                    fontSize: '14px',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#CDDC39'
                    e.currentTarget.style.boxShadow = '0 0 10px rgba(205, 220, 57, 0.2)'
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#333'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff' }}>Enquiry Type</label>
                <select
                  value={formData.enquiry}
                  onChange={(e) => setFormData({ ...formData, enquiry: e.target.value })}
                  style={{
                    backgroundColor: '#0a0a0a',
                    border: '2px solid #CDDC39',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    color: '#666',
                    fontSize: '14px',
                    cursor: 'pointer',
                    outline: 'none'
                  }}
                >
                  <option value="other">Other</option>
                  <option value="internship">Internship</option>
                  <option value="collaboration">Collaboration</option>
                  <option value="project">Project</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff' }}>Message</label>
                <textarea
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  style={{
                    backgroundColor: '#0a0a0a',
                    border: '1px solid #333',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    color: '#666',
                    fontSize: '14px',
                    transition: 'all 0.3s ease',
                    outline: 'none',
                    resize: 'none',
                    fontFamily: 'inherit'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#CDDC39'
                    e.currentTarget.style.boxShadow = '0 0 10px rgba(205, 220, 57, 0.2)'
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#333'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                />
              </div>

              <button
                onClick={handleSendMessage}
                style={{
                  backgroundColor: '#CDDC39',
                  color: '#000',
                  padding: '12px 32px',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  width: '100%'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.02)'
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(205, 220, 57, 0.4)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                Send Message
              </button>
            </div>

            {/* Right Side - Direct Contact Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Direct Contact Card */}
              <div style={{
                backgroundColor: '#111',
                border: '1px solid #333',
                borderRadius: '12px',
                padding: '24px',
                minHeight: '100px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: '#CDDC39', textAlign: 'center' }}>
                  Direct Contact
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '20px' }}>✉️</span>
                  <a
                    href="mailto:ketanp2605@gmail.com"
                    style={{
                      color: '#aaa',
                      textDecoration: 'none',
                      fontSize: '14px',
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#CDDC39'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#aaa'
                    }}
                  >
                    ketanp2605@gmail.com
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div style={{
                backgroundColor: '#111',
                border: '1px solid #333',
                borderRadius: '12px',
                padding: '24px',
                minHeight: '100px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: '#CDDC39', textAlign: 'center' }}>
                  Location
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '20px' }}>📍</span>
                  <p style={{ color: '#aaa', fontSize: '14px', margin: 0 }}>
                    Mumbai, India
                  </p>
                </div>
              </div>

              {/* Connect Card */}
              <div style={{
                backgroundColor: '#111',
                border: '1px solid #333',
                borderRadius: '12px',
                padding: '24px',
                minHeight: '100px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: '#CDDC39', width: '100%', textAlign: 'center' }}>
                  Connect
                </h3>
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', alignItems: 'center' }}>
                  {/* GitHub Button */}
                  <a
                    href="https://github.com/Ketan2605chavan"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '10px 24px',
                      borderRadius: '8px',
                      border: '2px solid #CDDC39',
                      backgroundColor: 'transparent',
                      color: '#CDDC39',
                      fontSize: '14px',
                      fontWeight: '600',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      display: 'inline-block'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#CDDC39'
                      e.currentTarget.style.color = '#000'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                      e.currentTarget.style.color = '#CDDC39'
                    }}
                  >
                    GitHub
                  </a>

                  {/* LinkedIn Button */}
                  <a
                    href="https://www.linkedin.com/in/ketan-chavan-260905/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '10px 24px',
                      borderRadius: '8px',
                      border: '2px solid #CDDC39',
                      backgroundColor: 'transparent',
                      color: '#CDDC39',
                      fontSize: '14px',
                      fontWeight: '600',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      display: 'inline-block'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#CDDC39'
                      e.currentTarget.style.color = '#000'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                      e.currentTarget.style.color = '#CDDC39'
                    }}
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#000', borderTop: '1px solid #333', paddingTop: '48px', paddingBottom: '48px', paddingLeft: '24px', paddingRight: '24px', textAlign: 'center', color: '#666', fontSize: '14px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <p>&copy; 2026 Ketan Chavan. All rights reserved.</p>
        </div>
      </footer>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  )
}
