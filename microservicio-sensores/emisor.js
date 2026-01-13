const { MongoClient } = require('mongodb');


const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'infraestructura_db';

async function iniciarSimulacion() {
  try {

    await client.connect();
    console.log("✅ Microservicio conectado a MongoDB");
    
    const db = client.db(dbName);
    const coleccion = db.collection('monitoreo');

  
    const sedes = ['ESPAÑA', 'PORTUGAL', 'FRANCIA', 'ITALIA', 'SUIZA', 'POLONIA', 'BRASIL'];

  
    const generarDato = async () => {
      const lectura = {
        pais: sedes[Math.floor(Math.random() * sedes.length)],
        estado: Math.random() > 0.1 ? 'ACTIVO' : 'ALERTA', 
        latencia: Math.floor(Math.random() * 50) + 10, 
        fecha: new Date()
      };

      await coleccion.insertOne(lectura);
      console.log(`📡 Dato enviado: ${lectura.pais} - Estado: ${lectura.estado}`);
    };

    
    setInterval(generarDato, 5000);

  } catch (error) {
    console.error("❌ Error en el microservicio:", error);
  }
}

iniciarSimulacion();