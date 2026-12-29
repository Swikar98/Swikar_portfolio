'use client';

export default function Loading() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
        backgroundColor: '#050505',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '24px',
      }}
    >
      {/* Profile Image */}
      <div style={{ position: 'relative' }}>
        <div
          style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '3px solid rgba(6, 182, 212, 0.5)',
            boxShadow: '0 0 40px rgba(6, 182, 212, 0.4)',
          }}
        >
          <img
            src="/swikar.jpg"
            alt="Swikar Singh"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
        {/* Spinning ring */}
        <div
          style={{
            position: 'absolute',
            top: '-10px',
            left: '-10px',
            right: '-10px',
            bottom: '-10px',
            borderRadius: '50%',
            border: '3px solid transparent',
            borderTopColor: '#06b6d4',
            animation: 'spin 1s linear infinite',
          }}
        />
      </div>

      {/* Logo */}
      <img
        src="/logo.png"
        alt="Logo"
        style={{
          height: '40px',
          width: 'auto',
        }}
      />

      {/* Loading dots */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <div
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: '#06b6d4',
            animation: 'pulse 1s ease-in-out infinite',
          }}
        />
        <div
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: '#06b6d4',
            animation: 'pulse 1s ease-in-out 0.2s infinite',
          }}
        />
        <div
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: '#06b6d4',
            animation: 'pulse 1s ease-in-out 0.4s infinite',
          }}
        />
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
