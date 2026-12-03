
# Assignment 1.4 – Notes

## 1. Server State vs Client State

Server state is data stored on a server, such as users,
posts and orders. TanStack Query manages server state.

Client state is data stored in the browser, such as
theme, search and modal visibility. Zustand manages
client state.

## 2. Why choose Redux Toolkit over Zustand?

Redux Toolkit is better for large and complex
applications that need predictable state management,
middleware, strict conventions and powerful DevTools.

## 3. What does staleTime do?

staleTime defines how long fetched data is considered
fresh. During this time, TanStack Query does not
automatically refetch the data just because it is
used again.

## 4. Why use invalidateQueries?

invalidateQueries marks cached data as stale so active
queries can fetch the latest data from the server.
It is preferred when the server is the source of truth.
