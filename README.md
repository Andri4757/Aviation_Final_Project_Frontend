# Aviation Front End

React UI for the Semester 4 Final Sprint aviation arrivals/departures project.

## Technology
- React
- Vite
- Plain CSS
- Fetch API
- HTTP Basic Authentication headers
- Docker

## Features required by the project
- Login using API username/password
- Switch between airports
- View arrivals for the selected airport
- View departures for the selected airport
- Admin section
- CRUD user interface for:
  - Flights
  - Airports
  - Airlines
  - Aircraft
  - Gates

## Run locally
First start the Spring Boot Back End on `http://localhost:8080`.

Then:
```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

Default classroom/demo login:
- username: `admin`
- password: `admin123`

## Run with Docker
```bash
docker build -t aviation-frontend .
docker run --rm -p 5173:80 aviation-frontend
```

For a deployed Back End, provide the API URL when building the image:
```bash
docker build --build-arg VITE_API_URL=https://YOUR-BACKEND/api -t aviation-frontend .
```

## Manual Testing Scenarios / User Stories
These scenarios are included because the assignment asks for manual Front End testing scenarios (User Stories).

### User Story 1 - Login
**As a user, I want to log in so that I can access the protected aviation API.**
1. Start Back End and Front End.
2. Open the Front End.
3. Enter correct credentials.
4. Click Login.
5. Expected: the arrivals/departures screen opens.
6. Repeat with a wrong password.
7. Expected: an authentication error appears.

### User Story 2 - Switch airports
**As a user, I want to switch airports so that I can see flight information for different airports in the same app.**
1. Open the Flights page.
2. Select a different airport.
3. Expected: Arrivals and Departures tables update for that airport.

### User Story 3 - Create an airport
**As an admin, I want to add an airport so that it is available in the system.**
1. Open Admin -> Airports.
2. Enter code, name, city, and country.
3. Click Add.
4. Expected: the new airport appears in the table.

### User Story 4 - Update an airline
**As an admin, I want to edit an airline so that incorrect information can be corrected.**
1. Open Admin -> Airlines.
2. Click Edit for an airline.
3. Change the name.
4. Click Save Changes.
5. Expected: the updated value appears in the table.

### User Story 5 - Delete an aircraft
**As an admin, I want to delete an aircraft so that old records can be removed.**
1. Open Admin -> Aircraft.
2. Click Delete for an aircraft that is not referenced by a flight.
3. Confirm deletion.
4. Expected: the aircraft disappears from the table.

### User Story 6 - Create a gate relationship
**As an admin, I want to assign a gate to an airport so that gates belong to an airport.**
1. Open Admin -> Gates.
2. Enter gate name and terminal.
3. Select an airport.
4. Click Add.
5. Expected: the new gate appears with the selected airport.

### User Story 7 - Create a flight with relationships
**As an admin, I want to create a flight so that it appears in arrivals/departures.**
1. Open Admin -> Flights.
2. Enter flight number, departure time, arrival time, and status.
3. Select Airline, Aircraft, Departure Airport, Arrival Airport, and Gate.
4. Click Add.
5. Open Flights.
6. Select the departure airport and confirm the flight appears under Departures.
7. Select the arrival airport and confirm the flight appears under Arrivals.

### User Story 8 - Edit and delete a flight
**As an admin, I want to edit and delete flights so that flight records remain accurate.**
1. Open Admin -> Flights.
2. Click Edit and change Status.
3. Save.
4. Expected: updated status appears.
5. Click Delete for the same flight.
6. Expected: it is removed.

## Git workflow expected during the sprint
Use feature branches and Pull Requests instead of committing team feature work directly to `main`.

Example:
```bash
git checkout -b feature/react-airport-selector
git add .
git commit -m "Add airport selector"
git push -u origin feature/react-airport-selector
```

Open a Pull Request, request another team member's review, verify the GitHub Action passes, then merge.
 
## AWS Deployment 
Front End: http://107.22.99.237
