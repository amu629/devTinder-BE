# devTinder APIs

## authRouter
- POST /signup
- POST /login
- POST /logout

## profileRouter
- GET /profile/view
- PATCH /profile/edit
- PATCH /profile/password

## connectionRequestRouter
- POST /request/send/interested/:userID
- POST /request/send/ignored/:userID
- POST /request/review/rejected/:userID
- POST /request/review/accepted/:userID

## userRouter
- GET /user/connections
- GET /users/requests
- GET /users/feed - Gets you the profiles of other users on platform

Status: ignore, interested, accepted, rejected