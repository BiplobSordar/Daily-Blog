"use client";

import { SessionProvider } from "next-auth/react";
import { BlogProvider } from "../context/BlogContext";
import { UserProvider } from "../context/UserContext";
import { Toaster } from "react-hot-toast";
import { CategoryProvider } from "../context/CategoryContext";

export default function ClientProviders({ children }) {
  return (
    <SessionProvider>
      <CategoryProvider>
      <BlogProvider>
        <UserProvider>
          {children}

          <Toaster
            position="top-center"
            reverseOrder={false}
            gutter={8}
            containerClassName=""
            containerStyle={{}}
            toasterId="default"
            toastOptions={{
         
              className: '',
              duration: 3000,
              removeDelay: 1000,
              style: {
                background: '#363636',
                color: '#fff',
              },

              
              success: {
                duration: 3000,
                iconTheme: {
                  primary: 'green',
                  secondary: 'black',
                },
              },
            }}
          />
        </UserProvider>
      </BlogProvider>
      </CategoryProvider>
    </SessionProvider>
  );
}
