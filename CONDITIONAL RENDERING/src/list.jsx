function List(){
    const fruits = ['apple', 'banana', 'orange', 'grape', 'kiwi'];
    const listItems = fruits.map(fruits=><li>{fruits}</li>)
    return(<ol>{listItems}</ol>)
}
export default List;