import "./ExpenseItem.css"

let ExpenseItem = function(){
    var expDate = new Date(2024,11,12)
    var expTitle = "Grocery";
    var expAmont = 70000
    return (
        <div>
            <div>{expDate.toISOString()}</div>
            <div>
                <div>{expTitle}</div>
                <div>{expAmont}</div>
            </div>
            
        </div>
    )
}

export default ExpenseItem