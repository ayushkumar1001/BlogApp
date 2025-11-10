import { Link } from 'react-router-dom'
import PostAuthor from '../components/PostAuthor'
import Thumbnail from '../images/blog22.jpg'

const PostDetail = () => {
  return (
    <section className='post-detail'>
      <div className='container post-detail_container'>
        <div className='post-detail_header'>
          <PostAuthor />
          <div className='post-detail_buttons'>
            <Link to={`/posts/werwer/edit`} className='btn sm primary'>Edit</Link>
            <Link to={`/posts/werwer/delete`} className='btn sm danger'>Delete</Link>
          </div>
        </div>
        <h1>This is the post title!</h1>
        <div className='post-detail_thumbnail'>
          <img src={Thumbnail} alt='' />
        </div>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Molestias, fugiat sint ipsa commodi, eligendi at repellendus
          architecto temporibus voluptas ea ab placeat tempore reprehenderit
          asperiores similique nam consectetur mollitia iure quasi. Qui nam
          beatae id natus consequatur tempora quo odit.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Molestias, fugiat sint ipsa commodi, eligendi at repellendus
          architecto temporibus voluptas ea ab placeat tempore reprehenderit
          asperiores similique nam consectetur mollitia iure quasi. Qui nam
          beatae id natus consequatur tempora quo odit.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Molestias, fugiat sint ipsa commodi, eligendi at repellendus
          architecto temporibus voluptas ea ab placeat tempore reprehenderit
          asperiores similique nam consectetur mollitia iure quasi. Qui nam
          beatae id natus consequatur tempora quo odit.
        </p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium ea minus, id accusamus quas nisi temporibus quis aliquam consequuntur, excepturi consectetur ducimus. Sequi dolores, atque consequatur est aliquam nulla nostrum id quidem numquam possimus pariatur molestiae ex qui officiis! Dolorem in reiciendis odit, facere illum excepturi consequatur, odio soluta aperiam veritatis, ab nam cupiditate eaque!
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Molestias, fugiat sint ipsa commodi, eligendi at repellendus
          architecto temporibus voluptas ea ab placeat tempore reprehenderit
          asperiores similique nam consectetur mollitia iure quasi. Qui nam
          beatae id natus consequatur tempora quo odit.
        </p>
      </div>
    </section>
  )
}

export default PostDetail
