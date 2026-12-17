export const formatDate = (timestamps)=>{
    const date = new Date(timestamps);

    return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}