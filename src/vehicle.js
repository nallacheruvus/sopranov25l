function reducer(state = { vehicle: ''}, action ) {
    switch (action.type) {
        case 'Car':
            return {
                vehicle:action.value
            }
        case 'Bike':
            return {
                vehicle:action.value
            }
        default:
            return {
                vehicle:''
            }
    }
}

export default reducer;