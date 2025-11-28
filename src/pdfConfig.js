//import { GlobalWorkerOptions } from 'pdfjs-dist/build/pdf';
//import workerUrl from './pdf.worker.js?url'; // ✅ use ?url for Vite

//GlobalWorkerOptions.workerSrc = workerUrl;

import { GlobalWorkerOptions } from 'pdfjs-dist/build/pdf';
import workerUrl from './pdf.worker.js';

GlobalWorkerOptions.workerSrc = workerUrl;