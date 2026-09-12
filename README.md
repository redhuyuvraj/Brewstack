# AWS Serverless Coffee Shop Application

A full-stack serverless application built with React frontend and AWS Lambda backend for managing a coffee shop inventory.

## 🚀 Features

- **Frontend**: React with Vite
- **Backend**: AWS Lambda Functions
- **Database**: Amazon DynamoDB
- **Authentication**: Amazon Cognito
- **API Gateway**: RESTful API
- **CRUD Operations**: Create, Read, Update, Delete coffee items

## 📁 Project Structure

```
AWS_SERVERLESS/
├── frontend/                    # React application
│   ├── src/
│   │   ├── App.jsx            # Main app component
│   │   ├── Home.jsx           # Coffee list component
│   │   ├── ItemDetails.jsx    # Coffee details component
│   │   ├── utils/
│   │   │   └── apis.js        # API functions
│   │   └── main.jsx           # App entry point
│   └── package.json
├── LambdaFunctionsWithLayer/   # Lambda functions
│   ├── get/                   # GET coffee(s)
│   ├── post/                  # CREATE coffee
│   ├── update/                # UPDATE coffee
│   └── delete/                # DELETE coffee
└── scripts/
    ├── create-lambda-zips.ps1 # PowerShell script for creating zip files
    └── recreate-zips.ps1      # Script to recreate zip files
```

## 🛠️ Technologies Used

- **Frontend**: React 19, Vite, React Router DOM
- **Authentication**: React OIDC Context, Amazon Cognito
- **Backend**: AWS Lambda (Node.js)
- **Database**: Amazon DynamoDB
- **API**: Amazon API Gateway
- **Deployment**: AWS CloudFront

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- AWS CLI configured
- AWS Account with appropriate permissions

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd AWS_SERVERLESS
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Deploy Lambda functions**
   ```bash
   # Run the PowerShell script to create zip files
   .\recreate-zips.ps1
   
   # Upload zip files to AWS Lambda
   # Use AWS Console or CLI to deploy the functions
   ```

### Environment Setup

1. **Create `.env` file in frontend directory**
   ```
   VITE_API_URL=https://your-api-gateway-url.amazonaws.com/stage
   ```

2. **Configure AWS Cognito**
   - Set up User Pool
   - Configure App Client
   - Add callback URLs: `http://localhost:5173` (for development)

3. **Deploy Lambda Functions**
   - Upload zip files to AWS Lambda
   - Set environment variables: `tableName = CoffeeShop`
   - Configure API Gateway routes

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/coffee` | Get all coffees |
| GET | `/coffee/{id}` | Get specific coffee |
| POST | `/coffee` | Create new coffee |
| PUT | `/coffee/{id}` | Update coffee |
| DELETE | `/coffee/{id}` | Delete coffee |

## 🔧 Development

### Frontend Development
```bash
cd frontend
npm run dev
```

### Creating Lambda Zip Files
```bash
# Windows PowerShell
.\recreate-zips.ps1
```

### Testing
- Frontend runs on `http://localhost:5173`
- Test CRUD operations through the UI
- Check browser console for API errors

## 🚀 Deployment

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy to AWS S3 + CloudFront

### Backend Deployment
1. Create Lambda functions in AWS Console
2. Upload zip files from `LambdaFunctionsWithLayer/`
3. Configure API Gateway
4. Set up DynamoDB table

## 📝 Environment Variables

### Frontend (.env)
```
VITE_API_URL=https://your-api-gateway-url.amazonaws.com/stage
```

### Lambda Functions
```
tableName=CoffeeShop
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Cognito Redirect Error**
   - Ensure callback URLs are configured correctly
   - Check `main.jsx` redirect URI matches Cognito settings

2. **API Connection Issues**
   - Verify `VITE_API_URL` in `.env` file
   - Check API Gateway CORS settings
   - Ensure Lambda functions are deployed

3. **Lambda Function Errors**
   - Check CloudWatch logs
   - Verify DynamoDB table exists
   - Ensure environment variables are set

## 📞 Support

For issues and questions, please create an issue in the repository. 
https://eu-north-1tl455nio0.auth.eu-north-1.amazoncognito.com/login?client_id=7ckucfga6dc8ut6uo86ijvqbbl&code_challenge=pqvEQE2da9iVbY6ZBmhsgs9K3Ag72z9tMHMZ5QCMp2E&code_challenge_method=S256&redirect_uri=https://d1fqxous9im8t3.cloudfront.net&response_type=code&scope=email+openid+phone&state=bc22a610b2a74634a5ef296a4e46b356
