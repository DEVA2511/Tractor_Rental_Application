
import CodeBlock from '../../components/UI/CodeBlock';

const CardsPage = () => {
  const cardCode = `<div class="card">
  <div class="card-header">
    <h3 class="card-title">Card Title</h3>
    <p class="card-subtitle">Card Subtitle</p>
  </div>
  <div class="card-body">
    <p>Card content goes here. You can put any content inside the card body.</p>
  </div>
  <div class="card-footer">
    <button class="btn btn-primary">Action</button>
  </div>
</div>`;

  const cardHoverCode = `<div class="card card-hover">
  <div class="card-body">
    <p>This card has hover effects</p>
  </div>
</div>`;

  const cardWithImageCode = `<div class="card">
  <img src="https://via.placeholder.com/400x200" class="card-img" alt="Card image">
  <div class="card-body">
    <h3 class="card-title">Card with Image</h3>
    <p>Card content below the image</p>
  </div>
</div>`;

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Cards</h1>
        <p className="text-gray-600">
          Flexible and extensible content container with multiple variants.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-6">Basic Card</h2>
          <div className="card mb-6">
            <div className="card-header">
              <h3 className="card-title">Card Title</h3>
              <p className="card-subtitle">Card Subtitle</p>
            </div>
            <div className="card-body">
              <p>Card content goes here. You can put any content inside the card body.</p>
            </div>
            <div className="card-footer">
              <button className="btn btn-primary">Action</button>
            </div>
          </div>
          
          <CodeBlock code={cardCode} title="Basic Card" />
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Card with Hover Effect</h2>
          <div className="card card-hover mb-6">
            <div className="card-body">
              <p>This card has hover effects. Hover over it to see the effect.</p>
            </div>
          </div>
          
          <CodeBlock code={cardHoverCode} title="Card with Hover" />
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold mb-6">Card with Image</h2>
          <div className="card max-w-md mb-6">
            <img src="https://via.placeholder.com/400x200" className="card-img" alt="Card image" />
            <div className="card-body">
              <h3 className="card-title">Card with Image</h3>
              <p>Card content below the image. Images can be placed at the top, bottom, or overlay.</p>
            </div>
          </div>
          
          <CodeBlock code={cardWithImageCode} title="Card with Image" />
        </div>
      </div>
    </div>
  );
};

export default CardsPage;