import React, {use, useEffect, useState} from 'react'
import NewItem from './NewItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import { cleanup } from '@testing-library/react';


const News = (props) => {
    const [articles, setArticles] = useState([])
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [totalResults, setTotalResults] = useState(0)


    const capitalizeFirstLetter = (string)=>{
        return string.charAt(0).toUpperCase() + string.slice(1);
    }
 
    const updatePage = async() =>{
        props.setProgress(10);

        let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
        setLoading(true)
        let data = await fetch(url);
        props.setProgress(40);

        let parsedData = await data.json()
        props.setProgress(70);
        setArticles(parsedData.articles)
        setLoading(false)
        setTotalResults(parsedData.totalResults)

        props.setProgress(100);
    }

    useEffect(() =>{
        document.title = `News Fast - ${capitalizeFirstLetter(props.category)}`;
        updatePage();
        // eslint-disable-next-line
    }, [])


    
    const handlePrevClick = async ()=>{
        setPage(page - 1)
        updatePage();

    }

    const handleNextClick = async ()=>{
        setPage(page+1)
        updatePage();
    }


    return (
    <div className='container my-4  '>
        <h1 className='text-center mb-4' style={{marginTop: '90px'}}>News Fast - Top {capitalizeFirstLetter (props.category)} headlines</h1>
        {loading && <Spinner/>}
            <div className='row'>
                {!loading && articles.map((element)=>{
                   return <div className='col-md-4 mb-4' key={element.url}>
                      <NewItem title ={element.title?element.title.slice(0, 50):""} 
                               description = {element.description?element.description.slice(0, 85):""} 
                               imageUrl ={element.urlToImage} 
                               newsUrl = {element.url} 
                               author ={element.author} 
                               date ={element.publishedAt}
                               source ={element.source.name}/>
                    </div>
                })}  
            </div>

            <div className='container d-flex justify-content-between'>
                <button disabled={page<=1} type="button" className="btn btn-dark" onClick={handlePrevClick}>&larr; Previous</button>
                <button disabled={(page +1 > Math.ceil(totalResults/props.pageSize))} type="button" className="btn btn-dark" onClick={handleNextClick}>Next &rarr;</button>
            </div>
    </div>
    )
  
}
   News.defaultProps ={
        pageSize: 6,
        country: 'us',
        category: 'general'
    }

    News.propTypes = {
        pageSize: PropTypes.number,
        country: PropTypes.string,
        category: PropTypes.string,
    }

export default News
