export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#0a0a0a',
      padding: '20px'
    }}>
      <div style={{
        marginBottom: '40px'
      }}>
        <svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          {/* Background circle */}
          <circle cx="200" cy="200" r="190" fill="url(#bgGradient)" />

          {/* Gradient definitions */}
          <defs>
            <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: '#1a472a', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#0d2818', stopOpacity: 1}} />
            </linearGradient>

            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: '#ffd700', stopOpacity: 1}} />
              <stop offset="50%" style={{stopColor: '#ffed4e', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#d4af37', stopOpacity: 1}} />
            </linearGradient>

            <linearGradient id="greenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{stopColor: '#10b981', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#059669', stopOpacity: 1}} />
            </linearGradient>
          </defs>

          {/* Dollar sign styled as code brackets */}
          <g transform="translate(200, 200)">
            {/* Left code bracket < */}
            <path d="M -60 -80 L -80 -60 L -80 60 L -60 80"
                  stroke="url(#goldGradient)"
                  strokeWidth="12"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"/>

            {/* Dollar sign $ in center */}
            <text x="0" y="30"
                  fontFamily="Arial, sans-serif"
                  fontSize="140"
                  fontWeight="bold"
                  fill="url(#goldGradient)"
                  textAnchor="middle">$</text>

            {/* Right code bracket > */}
            <path d="M 60 -80 L 80 -60 L 80 60 L 60 80"
                  stroke="url(#goldGradient)"
                  strokeWidth="12"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"/>
          </g>

          {/* Decorative elements - upward trending line */}
          <polyline points="60,300 100,270 140,250 180,260 220,230 260,210 300,190 340,170"
                    stroke="url(#greenGradient)"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.7"/>

          {/* Small circles on trend line */}
          <circle cx="60" cy="300" r="5" fill="#10b981" opacity="0.7"/>
          <circle cx="140" cy="250" r="5" fill="#10b981" opacity="0.7"/>
          <circle cx="220" cy="230" r="5" fill="#10b981" opacity="0.7"/>
          <circle cx="300" cy="190" r="5" fill="#10b981" opacity="0.7"/>
          <circle cx="340" cy="170" r="6" fill="#10b981"/>
        </svg>
      </div>

      <h1 style={{
        fontSize: '64px',
        fontWeight: 'bold',
        background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 50%, #d4af37 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '10px',
        fontFamily: 'Arial, sans-serif',
        letterSpacing: '2px'
      }}>
        Cash Code
      </h1>

      <p style={{
        fontSize: '20px',
        color: '#10b981',
        fontFamily: 'monospace',
        letterSpacing: '1px'
      }}>
        {'<Finance & Programming/>'}
      </p>

      <div style={{
        marginTop: '60px',
        padding: '20px',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderRadius: '12px',
        border: '1px solid rgba(16, 185, 129, 0.3)',
        maxWidth: '600px'
      }}>
        <h2 style={{
          color: '#10b981',
          fontSize: '24px',
          marginBottom: '15px',
          fontFamily: 'Arial, sans-serif'
        }}>About the Logo</h2>
        <p style={{
          color: '#a0a0a0',
          fontSize: '16px',
          lineHeight: '1.6',
          fontFamily: 'Arial, sans-serif'
        }}>
          The Cash Code logo combines financial symbolism with programming aesthetics.
          The dollar sign is enclosed in code brackets {'<$>'}, representing the fusion of
          finance and technology. The upward trending line symbolizes growth and success,
          while the gold and green color scheme evokes wealth and prosperity.
        </p>
      </div>

      <div style={{
        marginTop: '40px',
        fontSize: '14px',
        color: '#666',
        fontFamily: 'monospace'
      }}>
        Right-click the logo above to save it
      </div>
    </div>
  );
}
