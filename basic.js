async function main(params) {
    console.log("Hello");
    let variable = 5;
    console.log(variable);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.log(error);
        process.exit(1); // Optional: exit with error code
    });
