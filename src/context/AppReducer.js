export default (state, action) => {
  switch(action.type) {
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(transaction => transaction.id !== action.payload)
      }
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions]
      }
    // ADD THIS NEW CASE HERE
    case 'UPDATE_SALARY':
      return {
        ...state,
        monthlySalary: action.payload
      }
    default:
      return state;
  }
}