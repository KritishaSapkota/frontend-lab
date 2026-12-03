
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newUser) => {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newUser),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to create user');
      }

      return response.json();
    },

    onSuccess: (newUser) => {
      queryClient.setQueryData(['users'], (oldUsers = []) => [
        ...oldUsers,
        newUser,
      ]);
    },
  });
}
