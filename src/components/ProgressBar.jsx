export default function ProgressBar({
  current,
  total
}) {
  const percentage = (current / total) * 100;

  return (
    <div className="progress-container">

      <div className="progress-header">
        <span>
          Step {current} of {total}
        </span>

        <span>
          {Math.round(percentage)}%
        </span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{
            width: `${percentage}%`
          }}
        />
      </div>

    </div>
  );
}