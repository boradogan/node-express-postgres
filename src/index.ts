import app from "./app";
import "dotenv/config"
const PORT = process.env.PORT || 3001;


app.listen(PORT, (err) => {
    if(err) {
        throw new Error('Faield to start the HTTP server', {cause: err});
    }
    console.log(`HTTP server started on port ${PORT}`);
})