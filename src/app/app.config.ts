import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyCFjgSo-wDtnY-UGgLWLyU85vna6qnZDOU",
  authDomain: "fut-uch-c43ad.firebaseapp.com",
  projectId: "fut-uch-c43ad",
  storageBucket: "fut-uch-c43ad.firebasestorage.app",
  messagingSenderId: "187024038037",
  appId: "1:187024038037:web:dbb9d3f4dec241a301e39c"
};


const app = initializeApp(firebaseConfig);
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore())
  ]
};