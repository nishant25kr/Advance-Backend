import {createClient} from "redis"

const client = createClient()

async function Main(){
    try {
        await client.connect()
        while(true){
            const response = await client.brPop("submission",0);

            console.log(response)

            console.log("Processed user submission")
        }
    } catch (error) {
        console.log(error)
    }
}

Main()