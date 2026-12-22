\# Subly â€“ AI Subtitle Generator



An AI-powered subtitle generation platform that automatically converts speech from video and audio files into subtitles using OpenAI Whisper technology.



Subly provides a web-based interface where users can upload media files, process them in the background, and generate subtitles automatically.



\---



\## ðŸš€ Features



\- \*\*AI-Powered Transcription:\*\* Automatically converts speech into text using Faster-Whisper.

\- \*\*User Authentication:\*\* Secure registration and login using AWS Cognito.

\- \*\*Media Storage:\*\* Upload and store media files using Amazon S3.

\- \*\*Background Processing:\*\* Process transcription tasks asynchronously using Celery.

\- \*\*Redis Integration:\*\* Manage background task queues using Redis.

\- \*\*Subtitle Generation:\*\* Generate subtitle files in SRT format.

\- \*\*Project Management:\*\* Create, view, and manage subtitle projects.

\- \*\*Dashboard:\*\* Access projects through a user-friendly dashboard.

\- \*\*Modern UI:\*\* Responsive frontend built with Next.js and Tailwind CSS.



\---



\## ðŸ› ï¸ Tech Stack



\### Frontend

\- Next.js

\- React.js

\- TypeScript

\- Tailwind CSS



\### Backend

\- Python

\- FastAPI

\- SQLAlchemy

\- Pydantic



\### AI \& Processing

\- Faster-Whisper

\- Celery

\- Redis



\### Cloud \& Authentication

\- AWS S3

\- AWS Cognito



\### Database

\- SQLite



\### DevOps \& Tools

\- Docker

\- Docker Compose

\- Git

\- GitHub

\- PyCharm

\- VS Code



\---



\## ðŸ—ï¸ Project Architecture



Subly follows a frontend and backend architecture.



1\. Users register or log in through the application.

2\. Users upload an audio or video file.

3\. The backend handles the upload and stores media in Amazon S3.

4\. A transcription task is sent to Celery.

5\. Redis manages the background task queue.

6\. Faster-Whisper processes the audio and generates transcription.

7\. The generated subtitle file is stored in Amazon S3.

8\. Users can access their generated subtitles through the application.



\---



\## ðŸ“‚ Project Structure



```text

Subly/

â”‚

â”œâ”€â”€ backend/

â”‚   â”œâ”€â”€ app/

â”‚   â”‚   â”œâ”€â”€ api/

â”‚   â”‚   â”œâ”€â”€ auth/

â”‚   â”‚   â”œâ”€â”€ controllers/

â”‚   â”‚   â”œâ”€â”€ db/

â”‚   â”‚   â”œâ”€â”€ models/

â”‚   â”‚   â”œâ”€â”€ schemas/

â”‚   â”‚   â”œâ”€â”€ services/

â”‚   â”‚   â”œâ”€â”€ tasks/

â”‚   â”‚   â”œâ”€â”€ celery\_app.py

â”‚   â”‚   â”œâ”€â”€ config.py

â”‚   â”‚   â””â”€â”€ whisper\_loader.py

â”‚   â”‚

â”‚   â”œâ”€â”€ main.py

â”‚   â”œâ”€â”€ requirements.txt

â”‚   â””â”€â”€ Dockerfile

â”‚

â”œâ”€â”€ Frontend/

â”‚   â”œâ”€â”€ src/

â”‚   â”‚   â”œâ”€â”€ app/

â”‚   â”‚   â”œâ”€â”€ components/

â”‚   â”‚   â””â”€â”€ lib/

â”‚   â”œâ”€â”€ package.json

â”‚   â””â”€â”€ Dockerfile

â”‚

â”œâ”€â”€ data/

â”œâ”€â”€ docker-compose.yml

â”œâ”€â”€ FLOWCHART.md

â”œâ”€â”€ QUICK\_START.md

â”œâ”€â”€ README.md

â””â”€â”€ .gitignore

```



\---



\## âš™ï¸ Installation and Setup



\### Prerequisites



Install the following tools before running the project:



\- Python 3.11

\- Node.js and npm

\- Docker Desktop

\- Git

\- AWS account



\### 1. Clone the Repository



```bash

git clone https://github.com/Nikhilbombale/subly-ai-subtitle-generator

```



```bash

cd Subly

```



\### 2. Backend Setup



Navigate to the backend folder:



```bash

cd backend

```



Create a virtual environment:



```bash

python -m venv venv

```



Activate the virtual environment on Windows:



```powershell

.\\venv\\Scripts\\activate

```



Install dependencies:



```bash

pip install -r requirements.txt

```



Configure the required environment variables for the backend, including AWS credentials, Cognito settings, S3 bucket details, and application configuration.



\### 3. Frontend Setup



Open another terminal and navigate to the frontend folder:



```bash

cd Frontend

```



Install dependencies:



```bash

npm install

```



Configure the frontend environment variables, including the backend API URL.



\### 4. Start Redis



Make sure Docker Desktop is running.



Start Redis:



```bash

docker run -d --name subly-redis -p 6379:6379 redis:7

```



If the container already exists, start it using:



```bash

docker start subly-redis

```



\### 5. Run the Backend



From the backend folder, activate the virtual environment and run:



```bash

uvicorn main:app --reload

```



Backend API:



```text

http://localhost:8000

```



\### 6. Run the Celery Worker



Open another terminal:



```bash

cd backend

```



Activate the virtual environment:



```powershell

.\\venv\\Scripts\\activate

```



Start the worker:



```bash

celery -A app.celery\_app:celery\_app worker --pool=solo --loglevel=info

```



\### 7. Run the Frontend



From the Frontend folder:



```bash

npm run dev

```



Open the application:



```text

http://localhost:3000

```



\---



\## ðŸ”„ Application Workflow



```text

User

&#x20; |

&#x20; v

Next.js Frontend

&#x20; |

&#x20; v

FastAPI Backend

&#x20; |

&#x20; v

Amazon S3 Upload

&#x20; |

&#x20; v

Celery Task Queue

&#x20; |

&#x20; v

Redis

&#x20; |

&#x20; v

Faster-Whisper Transcription

&#x20; |

&#x20; v

Subtitle Generation (SRT)

&#x20; |

&#x20; v

Amazon S3 Storage

&#x20; |

&#x20; v

Frontend Subtitle Access

```



\---



\## ðŸ” Security



\- AWS credentials and secret keys should be stored in environment variables.

\- Never commit `.env` files or private credentials to GitHub.

\- Authentication is handled through AWS Cognito.

\- Configure appropriate access permissions for Amazon S3.



\---



\## ðŸ“¸ Application Screenshots



Screenshots of the application can be added here to demonstrate:



\- Landing Page

\- Login and Registration

\- Dashboard

\- New Project

\- Subtitle Editor



\---



\## ðŸŽ¯ Future Improvements



\- Support for multiple languages.

\- Subtitle translation.

\- Subtitle editing and customization.

\- Additional subtitle export formats.

\- Improved transcription performance.



\---



\## ðŸ‘¨â€ðŸ’» Author



\*\*Nikhil Rajendra Bombale\*\*



MCA Graduate | Python Developer



GitHub: https://github.com/Nikhilbombale



LinkedIn: https://www.linkedin.com/in/nikhil-bombale-8a70a128b/



\---



\## â­ Acknowledgements



\- Faster-Whisper for AI-powered speech recognition.

\- FastAPI for backend API development.

\- Next.js and React for frontend development.

\- Redis and Celery for background task processing.

\- Amazon Web Services for cloud storage and authentication.



\---



\*\*Subly â€“ Making subtitle generation simple with AI.\*\*
