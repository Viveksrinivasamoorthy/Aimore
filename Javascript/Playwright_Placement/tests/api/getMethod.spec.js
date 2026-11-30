const { test, expect } = require('@playwright/test');


test("test Get API", async ({request}) => {

    const resp = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    console.log(resp) 
    const bdy =await resp.body();
    console.log(bdy) 
    const response_JSON = await resp.json();
    console.log(response_JSON)

    const header = await resp.headers();
    console.log(header) 

    const headerArray = await resp.headersArray()
    console.log(headerArray)

    const restatus = await resp.status();

    console.log(restatus) 

    const restatusTxt = await resp.statusText();

    console.log(restatusTxt)

    expect(restatus).toBe(200);
    expect(restatusTxt).toBe("OK");

    expect(resp.ok()).toBeTruthy();


    expect(response_JSON).toHaveProperty("userId",1);

    expect(response_JSON.body).toContain("quia"); 
})