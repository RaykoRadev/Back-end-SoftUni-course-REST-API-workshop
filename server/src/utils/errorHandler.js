export const error = (err) => {
    // if ((err.name = "ValidatonError")) {
    //     return Object.values(err.errors)[0].message;
    // } else {
    //     return err.message;
    // }

    return err.errors ? Object.values(err.errors)[0].message : err.message;
};
