import React, { useState } from 'react'

const Contact = () => {
    const [name, setName] = useState('')
    const [message, setMessage] = useState('')
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        // For now, we'll just log the feedback locally and show a thank-you message.
        console.log('Feedback submitted', { name, message })
        setSubmitted(true)
        setName('')
        setMessage('')
    }

    return (
        <div className="contact-page">
            <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
                <h2>Contact Us</h2>
                <p>
                    We're here to help. Reach out to us at any time and we'll respond as soon as possible.
                </p>

                <div style={{ marginTop: 16 }}>
                    <h3>Contact Details</h3>
                    <p><strong>Phone:</strong> 8888888888</p>
                    <p><strong>Email:</strong> contacu.us@furni.ac.in</p>
                    <p>
                        We value your feedback and are committed to improving your shopping experience.
                        Share your thoughts below.
                    </p>
                </div>

                <div style={{ marginTop: 24 }}>
                    <h3>Send Feedback</h3>
                    {submitted ? (
                        <div style={{ padding: 12, background: '#f0fdf4', borderRadius: 8 }}>
                            Thank you — your feedback has been received.
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                <input
                                    placeholder="Your name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    style={{ padding: 8, borderRadius: 6, border: '1px solid #ddd' }}
                                />
                                <textarea
                                    placeholder="Your message"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    rows={5}
                                    style={{ padding: 8, borderRadius: 6, border: '1px solid #ddd' }}
                                />
                                <button
                                    type="submit"
                                    style={{ background: '#111827', color: '#fff', padding: '8px 12px', border: 'none', borderRadius: 6 }}
                                >
                                    Send Feedback
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Contact
