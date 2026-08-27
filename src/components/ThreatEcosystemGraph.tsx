import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { THREAT_SOLUTIONS } from '../data/threatsData';

interface GraphNode extends d3.SimulationNodeDatum {
  id: string;
  label: string;
  group: 'root' | 'category' | 'threat' | 'vector' | 'remediation';
  radius: number;
}

interface GraphLink extends d3.SimulationLinkDatum<GraphNode> {
  source: string | GraphNode;
  target: string | GraphNode;
  value: number;
}

export const ThreatEcosystemGraph: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = 600;

    // Clear previous graph
    d3.select(svgRef.current).selectAll("*").remove();

    const nodes: GraphNode[] = [];
    const links: GraphLink[] = [];

    // Root
    nodes.push({ id: 'ecosistema', label: 'Ecosistema de Amenazas', group: 'root', radius: 30 });

    const categories = new Set<string>();
    const vectors = new Set<string>();

    // Common vectors mapping
    const getVectorGroup = (text: string) => {
      const lower = text.toLowerCase();
      if (lower.includes('phishing') || lower.includes('correo')) return 'Phishing / Email';
      if (lower.includes('usb') || lower.includes('físico')) return 'Medios Físicos (USB)';
      if (lower.includes('rdp') || lower.includes('puerto')) return 'Exposición de Red (RDP)';
      if (lower.includes('descarga') || lower.includes('web') || lower.includes('software')) return 'Descargas Web / Software';
      if (lower.includes('contraseña') || lower.includes('fuerza bruta')) return 'Fuerza Bruta / Credenciales';
      return 'Vulnerabilidades / Otros';
    };

    Object.values(THREAT_SOLUTIONS).forEach((threat) => {
      // Category Node
      if (!categories.has(threat.categoria)) {
        categories.add(threat.categoria);
        nodes.push({ id: `cat_${threat.categoria}`, label: threat.categoria, group: 'category', radius: 25 });
        links.push({ source: 'ecosistema', target: `cat_${threat.categoria}`, value: 2 });
      }

      // Threat Node
      nodes.push({ id: `threat_${threat.id}`, label: threat.titulo, group: 'threat', radius: 20 });
      links.push({ source: `cat_${threat.categoria}`, target: `threat_${threat.id}`, value: 1 });

      // Infection Vector Node
      const vectorLabel = getVectorGroup(threat.vectorInfeccion);
      if (!vectors.has(vectorLabel)) {
        vectors.add(vectorLabel);
        nodes.push({ id: `vector_${vectorLabel}`, label: vectorLabel, group: 'vector', radius: 22 });
      }
      links.push({ source: `vector_${vectorLabel}`, target: `threat_${threat.id}`, value: 1 });

      // Remediation Pathways (Grouped by difficulty)
      const hasExpert = threat.experto.length > 0;
      if (hasExpert) {
        const remId = `rem_expert_${threat.id}`;
        nodes.push({ id: remId, label: 'Camino Forense', group: 'remediation', radius: 15 });
        links.push({ source: `threat_${threat.id}`, target: remId, value: 1 });
      }
    });

    const svg = d3.select(svgRef.current)
      .attr("viewBox", [0, 0, width, height])
      .call(d3.zoom<SVGSVGElement, unknown>().scaleExtent([0.1, 4]).on("zoom", (event) => {
        g.attr("transform", event.transform);
      }));

    const g = svg.append("g");

    const simulation = d3.forceSimulation<GraphNode>(nodes)
      .force("link", d3.forceLink<GraphNode, GraphLink>(links).id(d => d.id).distance(80))
      .force("charge", d3.forceManyBody().strength(-200))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius(d => (d as GraphNode).radius + 5).iterations(2));

    const link = g.append("g")
      .attr("stroke", "#475569")
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke-width", d => Math.sqrt(d.value));

    const colorMap = {
      root: '#6366f1',       // Indigo
      category: '#06b6d4',   // Cyan
      threat: '#f43f5e',     // Rose
      vector: '#f59e0b',     // Amber
      remediation: '#10b981' // Emerald
    };

    const node = g.append("g")
      .attr("stroke", "#1e293b")
      .attr("stroke-width", 1.5)
      .selectAll("circle")
      .data(nodes)
      .join("circle")
      .attr("r", d => d.radius)
      .attr("fill", d => colorMap[d.group])
      .call(drag(simulation) as any);

    node.append("title")
      .text(d => d.label);

    const labels = g.append("g")
      .selectAll("text")
      .data(nodes)
      .join("text")
      .text(d => d.group === 'threat' ? d.label.split(' ')[0] : d.label) // Shorten threat labels
      .attr("font-size", d => d.group === 'root' ? "12px" : "10px")
      .attr("fill", "#e2e8f0")
      .attr("text-anchor", "middle")
      .attr("dy", d => d.radius + 12)
      .style("pointer-events", "none");

    simulation.on("tick", () => {
      link
        .attr("x1", d => (d.source as GraphNode).x!)
        .attr("y1", d => (d.source as GraphNode).y!)
        .attr("x2", d => (d.target as GraphNode).x!)
        .attr("y2", d => (d.target as GraphNode).y!);

      node
        .attr("cx", d => d.x!)
        .attr("cy", d => d.y!);

      labels
        .attr("x", d => d.x!)
        .attr("y", d => d.y!);
    });

    function drag(simulation: d3.Simulation<GraphNode, undefined>) {
      function dragstarted(event: any) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }
      
      function dragged(event: any) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }
      
      function dragended(event: any) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }
      
      return d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended);
    }

    // Cleanup
    return () => {
      simulation.stop();
    };
  }, []);

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl" ref={containerRef}>
      <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
          Grafo Dinámico del Ecosistema de Amenazas
        </h3>
        <div className="flex gap-3 text-[10px] font-mono text-slate-400">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#06b6d4]"></span>Categorías</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#f43f5e]"></span>Amenazas</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#f59e0b]"></span>Vectores</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#10b981]"></span>Remediación</span>
        </div>
      </div>
      <svg ref={svgRef} className="w-full h-[600px] cursor-grab active:cursor-grabbing" style={{ touchAction: 'none' }}></svg>
      <div className="p-3 bg-slate-950/60 border-t border-slate-800 text-xs text-slate-400 text-center">
        Pista: Arrastra los nodos, o usa la rueda del ratón para acercar/alejar la vista del ecosistema forense.
      </div>
    </div>
  );
};
