# emSigner Pro - Digital Signature Gateway Integration Demo

A modern React application demonstrating integration with the emSigner Gateway API for digital document signing. This demo showcases a sleek, glassmorphic UI design with seamless API integration for secure document signing workflows.

## Features

- **Session Initialization**: Initialize secure signing sessions with the emSigner Gateway API
- **Parameter Display**: View and copy signing parameters (Parameter1, Parameter2, Parameter3)
- **Document Signing**: Submit documents for digital signature through the emSigner Gateway
- **PDF Download**: Download signed documents after successful signature completion
- **Modern UI**: Glassmorphic design with smooth animations and responsive layout
- **Copy to Clipboard**: Quick copy functionality for all parameters

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and development server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **UUID** - Unique identifier generation

## Prerequisites

Before running this project, ensure you have:

- Node.js (v16 or higher)
- npm or yarn package manager
- emSigner Gateway API backend running on `http://localhost:9090`

## Installation

1. Clone the repository:
```bash
git clone <your-repository-url>
cd ReactDemo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## API Configuration

This demo connects to a backend API running on `http://localhost:9090`. The following endpoints are used:

### POST `/api/getEmSignerParams`
Initializes a signing session and returns signing parameters.

**Request Body:**
```json
{
  "Name": "string",
  "FileType": "PDF",
  "SignatureMode": "12,1,2,3",
  "SelectPage": "LAST",
  "SignaturePosition": "Bottom-Right",
  "File": "base64-encoded-pdf",
  "ReferenceNumber": "uuid",
  ...
}
```

**Response:**
```json
{
  "Parameter1": "string",
  "Parameter2": "string",
  "Parameter3": "string"
}
```

### GET `/api/downloadpdf?ref={referenceNumber}`
Downloads the signed PDF document.

**Response:** Binary PDF file

## Project Structure

```
ReactDemo/
├── src/
│   ├── assets/
│   │   ├── DataEntity.json    # Sample signing request data
│   │   └── react.svg
│   ├── App.jsx                # Main app component with routing
│   ├── FormComponent.jsx      # Session initialization and parameter display
│   ├── Download.jsx           # PDF download page
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## How It Works

1. **Initialize Session**: User clicks "Initialize Session" button
2. **API Call**: Application sends POST request to `/api/getEmSignerParams` with signing configuration
3. **Display Parameters**: Received parameters (Parameter1, Parameter2, Parameter3) are displayed
4. **Copy Parameters**: Users can copy individual parameters to clipboard
5. **Submit for Signing**: User submits the form which posts to emSigner Gateway
6. **Return to App**: After signing, user is redirected back with reference number
7. **Download PDF**: User can download the signed PDF using the reference number

## Customization

### Modify Sample Data

Edit `src/assets/DataEntity.json` to customize the signing request:
- Change signer name
- Modify signature position
- Update callback URLs
- Configure signature modes

### Update API Endpoints

Update the API endpoints in the component files:
- `FormComponent.jsx` - Line 24
- `Download.jsx` - Line 21

### Styling

The application uses inline styles with a glassmorphic design. Modify the `styles` object in each component to customize the appearance.

## Known Limitations

- Backend API must be running on `http://localhost:9090`
- Sample PDF is embedded as base64 in DataEntity.json
- No authentication/authorization implemented (demo purposes only)
- Session timeout is handled by the emSigner Gateway

## Contributing

This is a demonstration project. Feel free to fork and modify for your own use cases. If you find issues or have suggestions:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [emSigner Gateway](https://www.emsigner.com/) - Digital signature service
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- [React](https://react.dev/) - JavaScript library for building user interfaces

## Support

For questions about emSigner Gateway API integration, refer to the [official emSigner documentation](https://www.emsigner.com/).

---

**Note:** This is a demonstration project showing emSigner Gateway API integration patterns. For production use, implement proper error handling, authentication, environment variables, and security best practices.
