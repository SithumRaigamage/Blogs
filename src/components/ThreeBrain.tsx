import React, { useRef, useEffect, useState } from 'react';
import ForceGraph3D from 'react-force-graph-3d';

interface Node {
  id: string;
  label: string;
  type: string;
  url: string;
  val: number;
}

interface Link {
  source: string;
  target: string;
}

interface Props {
  graphData: {
    nodes: Node[];
    links: Link[];
  };
}

export default function ThreeBrain({ graphData }: Props) {
  const fgRef = useRef<any>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Make it fit the container
    if (containerRef.current) {
      setDimensions({
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight
      });
    }

    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight
        });
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Add cool rotation effect
    if (fgRef.current) {
      fgRef.current.d3Force('charge').strength(-150);
      fgRef.current.cameraPosition({ z: 300 });

      let angle = 0;
      const interval = setInterval(() => {
        angle += Math.PI / 400;
        fgRef.current.cameraPosition({
          x: 300 * Math.sin(angle),
          z: 300 * Math.cos(angle)
        });
      }, 30);

      return () => clearInterval(interval);
    }
  }, []);

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%' }}>
      <ForceGraph3D
        ref={fgRef}
        width={dimensions.width}
        height={dimensions.height}
        graphData={graphData}
        nodeLabel="label"
        nodeColor={(node: any) => node.type === 'blog' ? '#3b82f6' : '#10b981'}
        nodeVal={(node: any) => node.val}
        linkColor={() => 'rgba(255, 255, 255, 0.15)'}
        linkWidth={1}
        backgroundColor="rgba(0,0,0,0)" // Transparent to let CSS backgrounds show
        showNavInfo={false}
        enableNodeDrag={false}
        onNodeClick={(node: any) => {
          if (node.url) {
            window.location.href = node.url;
          }
        }}
      />
    </div>
  );
}
