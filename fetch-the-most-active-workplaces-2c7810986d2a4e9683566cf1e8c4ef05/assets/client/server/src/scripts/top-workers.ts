// 1. Structure definition
interface WorkerShifts {
  name: string;
  shifts: number[]; // Maintained as an array to support multiple shifts
}

// 2. Data set new variable
const workers: WorkerShifts[] = [
  { name: "Dmitri David", shifts: [10] }, 
  { name: "Chike Williams", shifts: [7] },
  { name: "Fatima Khan", shifts: [6] }
];                                 

/**
 * 3. Asynchronous function to fetch shift data
 */
async function getShiftsAsync(): Promise<string> {
  // Simulating network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return JSON.stringify(workers, null, 2);
}

/**
 * 4. Main Execution
 */
async function getShifts() {
  console.log(" Initializing Request ");
  
  try {
    const jsonResponse = await getShiftsAsync();
    console.log("JSON Response Received:");
    console.log(jsonResponse);

    // Processing the JSON data
    const data: WorkerShifts[] = JSON.parse(jsonResponse);
    
    console.log("\n--- Worker Details ---");
    data.forEach(worker => {
      // .join(", ") works because shifts is an array
      console.log(`Worker: ${worker.name} | Shifts: ${worker.shifts.join(", ")}`);
    });

  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

getShifts();