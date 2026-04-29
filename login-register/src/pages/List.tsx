import { useBlogGetQuery } from "../store/api"

export default function List() {

    const { data, isLoading, isError } = useBlogGetQuery()

    let content;
    if (isError) {
        content = 'error'
    } else if (isLoading) {
        content = 'loading'
    } else {
        let newArray = data ? Object.entries(data) : [];
        content =
            <table className="container">
                <tr>
                    <td>title</td>
                    <td>image</td>
                    <td>desc</td>
                    <td>category</td>
                </tr>
                {
                    newArray.map(([id, item]) => (
                        <tr key={id}>
                            <td>{item.title}</td>
                            <td>
                                <img style={{ width: '100px' }} src={item.image} alt="" />
                            </td>
                            <td>
                                <div dangerouslySetInnerHTML={{ __html: item.desc }} />
                            </td>
                            <td>{item.category}</td>
                        </tr>
                    ))
                }
            </table>
    }



    return (

        <>
            {content}
        </>
    )
}
