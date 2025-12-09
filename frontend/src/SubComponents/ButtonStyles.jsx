export const ButtonStyles = () => (
  <style>{`
    .themed-button-wrapper {
      margin: 0 0.5em;
    }

    .themed-button-wrapper button {
      width: 9em;
      height: 3em;
      border-radius: 30em;
      font-size: 15px;
      font-family: inherit;
      font-weight: 600;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background-color: rgba(255, 255, 255, 0.05);
      color: #e5e7eb;
      position: relative;
      overflow: hidden;
      z-index: 1;
      cursor: pointer;
      transition: color .5s ease;
    }

    .themed-button-wrapper button:hover {
      color: #111827;
    }

    .themed-button-wrapper button::before {
      content: '';
      width: 0;
      height: 3em;
      border-radius: 30em;
      position: absolute;
      top: 0;
      left: 0;
      background-image: linear-gradient(to right, #86efac 0%, #a7f3d0 100%);
      transition: .5s ease;
      display: block;
      z-index: -1;
    }

    .themed-button-wrapper button:hover::before {
      width: 9em;
    }
  `}</style>
);
