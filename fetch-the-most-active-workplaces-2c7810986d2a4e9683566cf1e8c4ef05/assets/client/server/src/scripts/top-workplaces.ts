// 1. Structure definition
interface WorkplaceShifts {
  name: string;
  shifts: number[]; // Se mantiene como arreglo para soportar múltiples turnos por lugar
}

// 2. Data set (Actualizado a Workplaces)
const workplaces: WorkplaceShifts[] = [
    { name: "Martian Hydro", shifts: [10] },
    { name: "Luna Greens", shifts: [7] },
    { name: "Red Diamond Mines", shifts: [6] },
]
    /**
 * 3. Asynchronous function to fetch workplace data
 */
async function getWorkplacesAsync(): Promise<string> {
  // Simulación de retraso de red
  await new Promise(resolve => setTimeout(resolve, 500));
  return JSON.stringify(workplaces, null, 2);
}

/**
 * 4. Main Execution
 */
async function runScript() {
  console.log("--- Initializing Request ---");
  
  try {
    const jsonResponse = await getWorkplacesAsync();
    console.log("JSON Response Received:");
    console.log(jsonResponse);

    // Procesamiento de los datos JSON
    const data: WorkplaceShifts[] = JSON.parse(jsonResponse);
    
    console.log("\n Workplace Details ");
    data.forEach(place => {
      console.log(`Workplace: ${place.name} | Shifts: ${place.shifts.join(", ")}`);
    });

  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

runScript();