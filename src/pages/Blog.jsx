import About from '../components/Blog/About'
import MyStory from '../components/Blog/MyStory'
import GetInTouch from '../components/Blog/GetInTouch'

const Blog = () => (
    <main className='w-full flex-1 bg-linear-to-br from-neutral-dark/90 to-neutral-dark text-gray-300'>
        <About />
        <MyStory />
        <div className='mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8 lg:px-10'>
            <GetInTouch />
        </div>
    </main>
)

export default Blog
