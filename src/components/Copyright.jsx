export default function Copyright() {
  const year = new Date().getFullYear();

  return (
    <div className="ab-copyright">
      <div className="ab-container">
        <div className="ab-copyright-inner">
          <p>Copyright © {year} - Angelic Braids 5D. All Rights Reserved.</p>
          <p>
            Designed By:{' '}
            <a
              href="http://stellrit.com"
              target="_blank"
              rel="noopener noreferrer"
              title="StellR IT Inc"
            >
              Stellr IT Inc
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
