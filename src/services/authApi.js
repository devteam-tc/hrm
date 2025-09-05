import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL } from '../constants';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) {
        headers.set('Authorization', `Bearer ${token}`); 
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: '/hrms_tcerp/Users_login',
        method: 'POST',
        body: JSON.stringify({
          username: credentials.username,
          password: credentials.password,
        }),
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      transformResponse: (response) => {
        // Transform the response to match the expected format
        if (response && response.success) {
          return {
            status: '200',
            token: response.token,
            user_data: response.user
          };
        }
        return response;
      },
    }),
    getCurrentUser: builder.query({
      query: () => '/me',
    }),
  }),
});

export const { 
  useLoginMutation, 
  useGetCurrentUserQuery 
} = authApi;
