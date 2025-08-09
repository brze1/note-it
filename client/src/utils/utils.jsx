
export const formatDate = date => {
    date = new Date(date)
    return date.toLocaleDateString("en-US", {
        hour: "numeric",
        minute:"numeric",
        month: "short",
        day:"numeric",
        year:"numeric"
    })
}