import React from "react";
import { Link } from 'react-router-dom';

const ResearchPage = () => {
  // Check if user is admin
  const isAdmin = () => {
    const user = localStorage.getItem('user');
    if (user) {
      try {
        const userData = JSON.parse(user);
        return userData.role === 'admin';
      } catch (error) {
        return false;
      }
    }
    return false;
  };

  return (
    <>
      <header>
        <div id="navBar">
          <div className="container">
            <div className="logo logo-flex">
              <img src="/icons_images/hourglass.png" alt="hourglass-icon" className="hourglass-icon" />
              <Link to="/" className="logo-second size">TIMELY</Link>
              <p className="trademark">&trade;</p>
            </div>
            <div className="home logo-flex">
              <img src="/icons_images/home.png" alt="home-icon" className="icons" />
              <Link to="/" className="navbar-content size">Home</Link>
            </div>
            <div className="Product logo-flex">
              <img src="/icons_images/product.png" alt="product-icon" className="icons" />
              <Link to="/product" className="navbar-content size"> Product</Link>
            </div>
            <div className="research logo-flex">
              <img src="/icons_images/research.png" alt="research-icon" className="icons" />
              <Link to="/research" className="navbar-content size active">Research</Link>
            </div>
            <div className="aboutus logo-flex">
              <img src="/icons_images/aboutus.png" alt="aboutus-icon" className="icons" />
              <Link to="/about" className="navbar-content size">About Us</Link>
            </div>
            {/* Admin button - only show for admin users */}
            {isAdmin() && (
              <div className="admin logo-flex">
                <img src="/icons_images/research.png" alt="admin-icon" className="icons" />
                <Link to="/admin" className="navbar-content size">Admin</Link>
              </div>
            )}
            <div className="login logo-flex">
              <img src="/icons_images/signin.png" alt="login-icon" className="icons" />
              <Link to="/login" className="navbar-content size">Login</Link>
            </div>
          </div>
        </div>
        <div className="under-div"></div>
      </header>
      <main>
        {/* Hero Section Of Research Page */}
        <div className="image-container">
          <img src="/Images/research-hero-image3.jpg" alt="Watch" className="research-hero-image" />
          <div className="image-content">
            <p className="research-hero-content-first">Research</p>
            <p className="research-hero-content-second">Page</p>
          </div>
        </div>
        {/* Comparisons Table */}
        <div className="comparison">
          <table style={{ width: "100%" }}>
            <tbody>
              {/* 1st Comparison */}
              <tr>
                <td colSpan={2}><p className="comparision-list"><u>1st Comparision</u> - <u>Product Display In Home Page</u>.</p></td>
              </tr>
              <tr className="research-image-container">
                <td><a href="https://www.watches.com/" target="_blank" rel="noopener noreferrer"><img src="/Images/research9.png" alt="NBC News" /></a></td>
                <td><img src="/Images/research10.png" alt="Blog" /></td>
              </tr>
              <tr>
                <td colSpan={2} className="comparision-description" style={{ color: '#333' }}>We were inspired by how the new arrival section was displayed on the home page of <a href="https://www.watches.com/" target="_blank" rel="noopener noreferrer">  Watches.com</a>.  Its simplistic yet appealing and user-friendly design aligned with our website design philosophy. So, we implemented it in our home webpage, but with a few tweaks. Instead of displaying new arrivals, we used it to highlight and showcase our most loved watches.<br /><br /></td>
              </tr>
              {/* 2nd Comparison (was 4th) */}
              <tr><td colSpan={2}></td></tr>
              <tr><td colSpan={2}></td></tr>
              <tr><td colSpan={2}></td></tr>
              <tr>
                <td colSpan={2}><p className="comparision-list"><u>2nd Comparision</u> - <u>Product Details Page</u>.</p></td>
              </tr>
              <tr className="research-image-container">
                <td><a href="https://www.amazon.in/Daniel-Klein-Analog-Silver-Watch-DK11904-2/dp/B07V8HLNX6/ref=sr_1_4_sspa?dib=eyJ2IjoiMSJ9.kKjKQS4znx3qYX_TxaQknufh0ctTv2hefg5SHl9pSiPM_3yf5Aj3fBYH0i_vJpPtEuTiLkxMZ-PXMfjNI3vtgha6d8u-k-MFLMaJnjEadUZlp07lTkG6uicGyFwkubNwYgGFxc2c5canm2VI3F3pxCRw-blrbq7KHKSl2JbDPHaTYs7pjoPbjFXJbSWz9tBE_8l5NBcuQNAvbMZw2KW2xIbff9yDLdCyy9y-xdoT8FLpcds1wGa0kXgRUFI2poKanRQe6IpdfGDCcb90ViFvTO4KAiEtsSdXnd8L6r0eMGQ.LRth5Hirbxi5mbvT8RMEbvx4VxZRxhOzpVcB4MrsdR4&dib_tag=se&keywords=watch&qid=1737040033&s=apparel&sr=1-4-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&psc=1" target="_blank" rel="noopener noreferrer"><img src="/Images/research7.png" alt="Amazon" /></a></td>
                <td><img src="/Images/research8.png" alt="Product Details" /></td>
              </tr>
              <tr>
                <td colSpan={2} className="comparision-description" style={{ color: '#333' }}>We really liked how products name and their details were displayed in <a href="https://www.amazon.in/Daniel-Klein-Analog-Silver-Watch-DK11904-2/dp/B07V8HLNX6/ref=sr_1_4_sspa?dib=eyJ2IjoiMSJ9.kKjKQS4znx3qYX_TxaQknufh0ctTv2hefg5SHl9pSiPM_3yf5Aj3fBYH0i_vJpPtEuTiLkxMZ-PXMfjNI3vtgha6d8u-k-MFLMaJnjEadUZlp07lTkG6uicGyFwkubNwYgGFxc2c5canm2VI3F3pxCRw-blrbq7KHKSl2JbDPHaTYs7pjoPbjFXJbSWz9tBE_8l5NBcuQNAvbMZw2KW2xIbff9yDLdCyy9y-xdoT8FLpcds1wGa0kXgRUFI2poKanRQe6IpdfGDCcb90ViFvTO4KAiEtsSdXnd8L6r0eMGQ.LRth5Hirbxi5mbvT8RMEbvx4VxZRxhOzpVcB4MrsdR4&dib_tag=se&keywords=watch&qid=1737040033&s=apparel&sr=1-4-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&psc=1" target="_blank" rel="noopener noreferrer"> Amazon</a> shopping website. Along with its appealing visuals, its popularity has helped make this style of product detail page very familiar to consumers. So, we implemented it with little changes in our website for its appeal and familiarity.<br /><br /></td>
              </tr>
              {/* 3rd Comparison (was 6th) */}
              <tr><td colSpan={2}></td></tr>
              <tr><td colSpan={2}></td></tr>
              <tr><td colSpan={2}></td></tr>
              <tr>
                <td colSpan={2}><p className="comparision-list"><u>3rd Comparision</u> - <u>Trust since Panel.</u></p></td>
              </tr>
              <tr className="research-image-container">
                <td><a href="https://www.jomashop.com/" target="_blank" rel="noopener noreferrer"><img src="/Images/jomashop-trust_since.png" alt="Jomashop Image" /></a></td>
                <td><img src="/Images/trust-since.png" alt="Timely About Us" /></td>
              </tr>
              <tr>
                <td colSpan={2} className="comparision-description" style={{ color: '#333' }}>The "Trust Panel" from <a href="https://www.jomashop.com/" target="_blank" rel="noopener noreferrer">Jomashop</a> caught our eyes as it was a perfect way to add credibility to the website, making it more trustworthy to any possible consumers. So we implemented their design with changes tailored to our website design philosophy. We added "Trust since 2006" and "10000+ Five Star Reviews" to convey the message of reliability and positive consumer experience that our website has been able to offer.<br /><br /></td>
              </tr>
              <tr><td colSpan={2}></td></tr>
            </tbody>
          </table>
        </div>
      </main>
      <footer style={{ marginTop: 'auto' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            width: '100vw',
            maxWidth: '100vw',
            flexWrap: 'wrap',
            paddingTop: 30,
            margin: 0,
            boxSizing: 'border-box',
          }}
        >
          <div className="footer-content">
            <div className="company-logo">
              <img src="/icons_images/hourglass-white.png" alt="company-logo" className="footer-company-logo" style={{ height: "30px", width: "20px" }} />
              <div className="company-logo-first">
                <h1 className="logo-content">TIMELY</h1>
                <p className="logo-content-trademark">&trade;</p>
              </div>
            </div>
          </div>
          <div className="footer-content">
            <h3>Contact Us</h3>
            <p>Email: Timely24@gmail.com</p>
            <p>Phone: 01-5970012</p>
            <p>Address: Mahakavi Marg, Kathmandu</p>
          </div>
          <div className="footer-content">
            <h3>Quick Links</h3>
            <div className="links"><Link to="/">Home</Link></div>
            <div className="links"><Link to="/product">Product</Link></div>
            <div className="links"><Link to="/research">Research</Link></div>
            <div className="links"><Link to="/about">About Us</Link></div>
            <div className="links"><Link to="/login">Login</Link></div>
          </div>
          <div className="footer-content">
            <h3>Follow Us</h3>
            <div className="socials">
              <a href="#"><img src="/icons_images/facebook.png" alt="fb-logo" className="footer-socials-icons" /></a>
              <a href="#"><img src="/icons_images/instagram.png" alt="insta-logo" className="footer-socials-icons" /></a>
              <a href="#"><img src="/icons_images/twitter.png" alt="twitter-logo" className="footer-socials-icons" /></a>
              <a href="#"><img src="/icons_images/linkedin.png" alt="linkedin-logo" className="footer-socials-icons" /></a>
            </div>
          </div>
          <div className="bottombar">
            <p>&copy; 2025 Timely. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default ResearchPage; 