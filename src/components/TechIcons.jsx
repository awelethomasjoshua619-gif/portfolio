import React from 'react'

export function ReactIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" width={size} height={size} {...props}>
      <title>React</title>
      <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
    </svg>
  )
}

export function AngularIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Angular</title>
      <path d="M12 1 22 4.6 20.4 17.8 12 23 3.6 17.8 2 4.6Z" fill="#DD0031" />
      <path d="M12 1 22 4.6 20.4 17.8 12 23Z" fill="#C3002F" />
      <path d="M12 4.5 5.8 18h2.6l1.3-3.2h4.6l1.3 3.2h2.6L12 4.5Zm0 5 1.5 3.6h-3Z" fill="#fff" />
    </svg>
  )
}

export function JSIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>JavaScript</title>
      <path d="M0 0h24v24H0z" fill="#F7DF1E"/>
      <path d="M1.5 1.5v21h21v-21h-21zm14.7 15.2c-.7 0-1.3-.2-1.8-.7-.5-.5-.7-1.1-.7-1.8h1.5c0 .4.1.7.3.9.2.2.6.3 1 .3.3 0 .6-.1.8-.3.2-.2.3-.4.3-.7 0-.3-.1-.5-.3-.7-.2-.2-.6-.3-1.1-.5-.7-.2-1.3-.5-1.7-.8-.4-.3-.6-.8-.6-1.4 0-.6.2-1.2.7-1.6.5-.4 1.1-.6 1.9-.6.7 0 1.3.2 1.8.6.5.4.7 1 .7 1.7h-1.5c0-.4-.1-.6-.3-.8-.2-.2-.5-.3-.8-.3-.3 0-.5.1-.7.2-.2.1-.2.3-.2.5 0 .2.1.4.3.5.2.1.6.3 1.2.5.7.2 1.2.5 1.6.8.4.3.6.8.6 1.4 0 .7-.2 1.3-.7 1.7-.6.5-1.3.7-2 .7zm-4.7-2.6c0 .7-.2 1.3-.7 1.7-.5.5-1.2.7-2.1.7-.8 0-1.4-.2-1.9-.6-.5-.4-.7-1-.7-1.7h1.5c0 .4.1.7.3.9.2.2.5.3.9.3.3 0 .6-.1.8-.3.2-.2.3-.4.3-.8V10h1.6v5.6z" fill="#000000"/>
    </svg>
  )
}

export function TSIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>TypeScript</title>
      <path d="M0 0h24v24H0z" fill="#3178C6"/>
      <path d="M12.3 14.2c0 .4-.1.8-.3 1-.2.3-.5.4-.9.4-.3 0-.6-.1-.8-.3-.2-.2-.3-.5-.3-.9H8.5c0 .7.2 1.3.7 1.7.5.5 1.2.7 2 .7.8 0 1.4-.2 1.9-.6.5-.4.7-1 .7-1.7V10H12.3v4.2zm6.2-4.2h-2.1v6.5h-1.6V11h-2.1V9.7h5.8V11z" fill="#FFFFFF"/>
    </svg>
  )
}

export function CSharpIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>C#</title>
      <rect x="1" y="1" width="22" height="22" rx="5" fill="#68217A" />
      <text x="12" y="16" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700" fill="#FFFFFF">C#</text>
    </svg>
  )
}

export function HTMLIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>HTML5</title>
      <path d="M1.5 0h21l-1.91 21.563L12 24l-8.59-2.438L1.5 0z" fill="#E34F26"/>
      <path d="M12 2.18v19.67l6.83-1.94L20.32 3.86H12z" fill="#EF652A"/>
      <path d="M12 9.29H7.66l.3 3.39H12v2.99l-4.14-1.07-.27-3.09H4.91l.48 5.48L12 19.46V9.29z" fill="#EBEBEB"/>
      <path d="M12 9.29v7.18l4.14-1.07.54-6.11H12zm0-5.43v2.99h7.45l-.26 2.97H12v2.99h4.51l-.52 5.86L12 19.46v-3.79l.52-5.86H12z" fill="#FFFFFF"/>
    </svg>
  )
}

export function CSSIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>CSS3</title>
      <path d="M1.5 0h21l-1.91 21.563L12 24l-8.59-2.438L1.5 0z" fill="#1572B6"/>
      <path d="M12 2.18v19.67l6.83-1.94L20.32 3.86H12z" fill="#33A9DC"/>
      <path d="M12 9.29H7.66l.3 3.39H12v2.99l-4.14-1.07-.27-3.09H4.91l.48 5.48L12 19.46V9.29z" fill="#EBEBEB"/>
      <path d="M12 9.29v7.18l4.14-1.07.54-6.11H12zm0-5.43v2.99h7.45l-.26 2.97H12v2.99h4.51l-.52 5.86L12 19.46v-3.79l.52-5.86H12z" fill="#FFFFFF"/>
    </svg>
  )
}

export function TailwindIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Tailwind CSS</title>
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" fill="#06B6D4"/>
    </svg>
  )
}

export function FigmaIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Figma</title>
      <path d="M12 0C8.685 0 6 2.685 6 6v3c0 3.315 2.685 6 6 6h3V6c0-3.315-2.685-6-6-6z" fill="#F24E1E"/>
      <path d="M6 12c0-3.315 2.685-6 6-6s6 2.685 6 6-2.685 6-6 6-6-2.685-6-6z" fill="#FF7262"/>
      <path d="M12 12c0-3.315 2.685-6 6-6s6 2.685 6 6-2.685 6-6 6-6-2.685-6-6z" fill="#1ABC9C"/>
      <path d="M12 15c-3.315 0-6 2.685-6 6s2.685 6 6 6 6-2.685 6-6v-3h-6z" fill="#0ACF83"/>
      <path d="M18 15v3c0 3.315-2.685 6-6 6s-6-2.685-6-6 2.685-6 6-6h6z" fill="#A259FF"/>
    </svg>
  )
}

export function GitIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Git</title>
      <path d="M23.384 11.41L12.59.616a1.686 1.686 0 0 0-2.388 0L9.05 1.77l3.197 3.197a1.69 1.69 0 0 1 2.392 2.392l2.91 2.91a1.69 1.69 0 0 1 2.104 2.52l-2.91-2.91v4.887a1.69 1.69 0 0 1-1.077 1.562V11.23a1.69 1.69 0 0 1-1.076-1.562V9.45a1.69 1.69 0 0 1-1.185-1.562v-2.98L7.337 7.037v5.526a1.69 1.69 0 0 1 .536 1.222c0 .93-.755 1.684-1.684 1.684a1.69 1.69 0 0 1-1.684-1.684c0-.756.5-1.4 1.185-1.583V6.892c-.685-.183-1.185-.827-1.185-1.583 0-.93.755-1.684 1.684-1.684.756 0 1.4.5 1.583 1.185L10.2 2.98a1.69 1.69 0 0 0 0 2.388l10.796 10.796a1.686 1.686 0 0 0 2.388 0z" fill="#F05032"/>
    </svg>
  )
}

export function GitHubIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>GitHub</title>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" fill="#f0f0f0"/>
    </svg>
  )
}

export function PythonIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Python</title>
      <path d="M11.8 2C6.7 2 7 4.2 7 4.2v2.3h5v.8H5.7S2 6.9 2 12s3.1 5.1 3.1 5.1H7v-2.4s-.1-3 2.9-3h5s2.8.1 2.8-2.7V4.8S18 2 11.8 2Z" fill="#3776AB"/>
      <circle cx="9.6" cy="4.8" r=".8" fill="#fff"/>
      <path d="M12.2 22c5.1 0 4.8-2.2 4.8-2.2v-2.3h-5v-.8h6.3s3.7.4 3.7-4.7-3.1-5.1-3.1-5.1H17v2.4s.1 3-2.9 3h-5s-2.8-.1-2.8 2.7v4.2S6 22 12.2 22Z" fill="#FFD43B"/>
      <circle cx="14.4" cy="19.2" r=".8" fill="#fff"/>
    </svg>
  )
}

export function DjangoIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Django</title>
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#092E20"/>
      <text x="12" y="18" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="17" fontWeight="700" fill="#44B78B">D</text>
    </svg>
  )
}

export function MongoDBIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>MongoDB</title>
      <path d="M12 1.5C8.8 5.1 6.7 8.1 6.7 12.2c0 4 1.8 6.7 4.6 8.1l.7 2.2.7-2.2c2.8-1.5 4.6-4.2 4.6-8.1C17.3 8.1 15.2 5.1 12 1.5Z" fill="#47A248"/>
      <path d="M12 7v13" stroke="#D8EFD9" strokeWidth=".8" strokeLinecap="round"/>
    </svg>
  )
}

export function MySQLIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 256 252" width={size} height={size} {...props}>
      <title>MySQL</title>
      <path d="M236 194c-14 0-25 1-34 5-3 1-7 1-7 4l3 6c2 3 5 8 9 11l11 8 21 10 11 9 6 4-3-6-5-5c-5-7-11-13-18-18-6-3-18-9-20-15h-1l12-3 18-3 8-2v-2l-9-10c-8-8-18-15-28-22l-18-8c-2-1-6-2-7-4l-7-13-15-30-8-20c-18-30-38-48-68-65-6-4-14-5-22-7l-13-1-8-6C34 5 8-9 1 9c-5 11 7 22 11 28l9 13 3 9c3 8 5 17 9 24l6 10c2 2 4 3 5 6-3 4-3 9-4 13-7 20-4 44 5 59 2 4 9 14 18 10 8-3 6-13 8-22l1-4 8 14c5 9 14 18 22 24 4 3 8 8 13 10l-4-4-9-10c-8-10-14-21-20-32l-7-17-3-6c-3 4-7 7-9 12-3 7-3 17-4 26h-1c-6-1-8-7-10-12-5-12-6-32-1-46 1-4 6-15 4-19-1-3-4-5-6-7l-7-12-10-30-9-13c-3-5-7-8-10-14-1-2-2-5 0-7l2-2c2-2 9 0 11 1 6 3 12 5 17 9l8 6h4c6 1 12 0 17 2 9 3 18 7 25 12 23 14 42 35 54 59 3 4 3 8 5 12l12 26c4 8 7 16 12 23 3 4 14 6 18 8l12 4 18 12c2 0 11 7 12 10Z" fill="#00758F"/>
      <path d="m58 43-7 1 6 7 4 9v-1c3-1 4-4 4-8l-2-4-5-4Z" fill="#00758F"/>
    </svg>
  )
}

export function FlutterIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Flutter</title>
      <path d="M14.2 2 3.5 12.7l3.3 3.3L20.8 2H14.2Z" fill="#42A5F5"/>
      <path d="m14.2 11.2-3.3 3.3 3.3 3.3 6.6-6.6h-6.6Z" fill="#0D47A1"/>
      <path d="m6.8 17.5 3.3-3.3 3.3 3.3-3.3 3.3-3.3-3.3Z" fill="#42A5F5"/>
      <path d="m10.1 20.8 3.3-3.3 6.6 6.5h-6.6l-3.3-3.2Z" fill="#0D47A1"/>
    </svg>
  )
}

export function DartIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Dart</title>
      <path d="M4 3.2 12 2l9 9.1-8.9 10.8L4 16.1V3.2Z" fill="#0175C2"/>
      <path d="m4 3.2 8 8h9l-9-9.1L4 3.2Z" fill="#29B6F6"/>
      <path d="M12 11.2v10.7l8.9-10.8H12Z" fill="#01579B"/>
    </svg>
  )
}

export function ExpoIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Expo</title>
      <path d="M12 2.1c3.2 0 8.8 10.1 8.8 15.1 0 2.4-1.1 4.1-3.2 4.1-1.6 0-3.5-2.4-5.6-6.2-2.1 3.8-4 6.2-5.6 6.2-2.1 0-3.2-1.7-3.2-4.1C3.2 12.2 8.8 2.1 12 2.1Z" fill="#fff"/>
      <path d="M12 6.1c-1.6 2.8-3.2 5.7-4.3 8.3 1.3-1.3 2.7-2 4.3-2s3 .7 4.3 2c-1.1-2.6-2.7-5.5-4.3-8.3Z" fill="#101010"/>
    </svg>
  )
}

export function JupyterIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Jupyter</title>
      <path d="M4.3 9.4a7.8 7.8 0 0 0 15.4 0 7.8 7.8 0 0 1-15.4 0Zm15.4 5.2a7.8 7.8 0 0 0-15.4 0 7.8 7.8 0 0 1 15.4 0Z" fill="#F37626"/>
      <circle cx="4" cy="4" r="1.4" fill="#767677"/>
      <circle cx="20" cy="4" r="1.4" fill="#767677"/>
      <circle cx="4" cy="20" r="1.4" fill="#767677"/>
      <circle cx="20" cy="20" r="1.4" fill="#767677"/>
    </svg>
  )
}

export function NodeIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Node.js</title>
      <path d="m12 1.5 9 5.2v10.6l-9 5.2-9-5.2V6.7l9-5.2Z" fill="#539E43"/>
      <text x="12" y="14.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="700" fill="#fff">JS</text>
    </svg>
  )
}

export function ExpressIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Express</title>
      <text x="12" y="17" textAnchor="middle" fontFamily="Georgia, serif" fontSize="14" fontStyle="italic" fontWeight="700" fill="#f4f4f4">ex</text>
      <path d="M4 19h16" stroke="#f4f4f4" strokeWidth="1" opacity=".7"/>
    </svg>
  )
}

export function NextIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Next.js</title>
      <circle cx="12" cy="12" r="10" fill="#f4f4f4"/>
      <path d="M7 17V7l9 10V7" fill="none" stroke="#111" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function PostgreSQLIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>PostgreSQL</title>
      <path d="M7.1 4.1c2.1-1.6 7.1-1.8 9.6-.5 2 1 2.8 3 2.4 5.4l-.7 4.7c-.2 1.3-1 2.1-2.2 2.1h-1.1v3.4h-2.4v-5.3h2.5l.8-5.4c.2-1.4-.4-2.4-1.8-2.8-1.8-.5-5-.4-6.4.7-.8.6-1.1 1.5-1.1 2.7v4.3H4.3V8.8c0-2 1-3.7 2.8-4.7Z" fill="#4169E1"/>
      <path d="M6.7 12.4H5.1v3.3c0 1.8 1 2.8 2.7 2.8h1.7v-2H8c-.6 0-.9-.3-.9-.9v-3.2h-.4Zm5-3.7a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" fill="#4169E1"/>
    </svg>
  )
}

export function PrismaIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Prisma</title>
      <path d="M9.2 2.4c.4-.6 1.3-.5 1.7.1l9 15.2c.4.7 0 1.5-.8 1.7L7 22.1c-.9.2-1.6-.6-1.4-1.4L9.2 2.4Z" fill="#5A67D8"/>
      <path d="m10.7 6.3-2.8 12 8.2-2.1-5.4-9.9Z" fill="#101010"/>
    </svg>
  )
}

export function SQLIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>SQL</title>
      <path d="M3.5 5.5C3.5 3.8 7.3 2.5 12 2.5s8.5 1.3 8.5 3v13c0 1.7-3.8 3-8.5 3s-8.5-1.3-8.5-3v-13Z" fill="#1479B8"/>
      <path d="M3.5 5.5c0 1.7 3.8 3 8.5 3s8.5-1.3 8.5-3M3.5 11.8c0 1.7 3.8 3 8.5 3s8.5-1.3 8.5-3" fill="none" stroke="#B8E4F7" strokeWidth="1.2"/>
      <text x="12" y="13.2" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="5.2" fontWeight="700" fill="#fff">SQL</text>
    </svg>
  )
}

export function BootstrapIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Bootstrap</title>
      <rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="#7952B3" />
      <text x="12" y="17.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="700" fill="#fff">B</text>
    </svg>
  )
}

export function FlaskIcon({ size = 28, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <title>Flask</title>
      <path d="M9 2h6v2h-1v5.1l5.2 8.1A3.1 3.1 0 0 1 16.6 22H7.4a3.1 3.1 0 0 1-2.6-4.8L10 9.1V4H9V2Z" fill="#f4f4f4"/>
      <path d="M9.1 14.2h5.8l2.6 4.1c.4.7-.1 1.7-.9 1.7H7.4c-.9 0-1.4-1-.9-1.7l2.6-4.1Z" fill="#E87A24"/>
      <path d="M9 2h6v2H9z" fill="#E87A24"/>
    </svg>
  )
}

const icons = {
  react: ReactIcon,
  angular: AngularIcon,
  javascript: JSIcon,
  typescript: TSIcon,
  csharp: CSharpIcon,
  html5: HTMLIcon,
  css3: CSSIcon,
  tailwindcss: TailwindIcon,
  figma: FigmaIcon,
  git: GitIcon,
  github: GitHubIcon,
  python: PythonIcon,
  django: DjangoIcon,
  mongodb: MongoDBIcon,
  mysql: MySQLIcon,
  flutter: FlutterIcon,
  dart: DartIcon,
  expo: ExpoIcon,
  jupyter: JupyterIcon,
  nodejs: NodeIcon,
  express: ExpressIcon,
  nextjs: NextIcon,
  postgresql: PostgreSQLIcon,
  prisma: PrismaIcon,
  sql: SQLIcon,
  bootstrap: BootstrapIcon,
  flask: FlaskIcon
}

export default function TechIcon({ name, ...props }) {
  if (!name) return null
  const IconComponent = icons[name.toLowerCase()]
  if (!IconComponent) return null
  return <IconComponent {...props} />
}
